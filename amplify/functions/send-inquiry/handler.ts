import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';

// Lambda(Node.js) 전역. amplify 폴더에는 @types/node 가 없어 최소한만 선언합니다.
declare const process: { env: Record<string, string | undefined> };
declare const Buffer: { from(s: string, enc: string): { toString(enc: string): string } };

const ses = new SESv2Client({});

const LIMITS: Record<string, number> = {
  org: 200, name: 100, phone: 50, email: 200, type: 100, message: 5000, subject: 300,
};
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

type Payload = Record<string, unknown>;
type Event = { body?: string; isBase64Encoded?: boolean; requestContext?: { http?: { method?: string } } };

const reply = (statusCode: number, body: object) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/\r/g, '').trim().slice(0, max) : '';
// 메일 헤더에 들어가는 값은 줄바꿈을 없앱니다.
const oneLine = (s: string) => s.replace(/[\n\t]+/g, ' ');

export const handler = async (event: Event) => {
  if (event.requestContext?.http?.method === 'OPTIONS') return reply(204, {});

  let data: Payload;
  try {
    const raw = event.isBase64Encoded ? Buffer.from(event.body ?? '', 'base64').toString('utf8') : event.body ?? '';
    data = JSON.parse(raw);
  } catch {
    return reply(400, { success: false, message: 'invalid json' });
  }

  // 봇이 채우는 숨은 필드. 채워져 있으면 조용히 성공 처리합니다.
  if (clean(data.botcheck, 10)) return reply(200, { success: true });

  const f = Object.fromEntries(Object.entries(LIMITS).map(([k, max]) => [k, clean(data[k], max)]));
  if (!f.org || !f.name || !f.message || !EMAIL_RE.test(f.email)) {
    return reply(400, { success: false, message: 'missing fields' });
  }

  const subject = oneLine(f.subject || `[홈페이지 문의] ${f.type} - ${f.org}`);
  const text = [
    `기관명: ${f.org}`,
    `담당자: ${f.name}`,
    `연락처: ${f.phone || '-'}`,
    `이메일: ${f.email}`,
    `문의 유형: ${f.type || '-'}`,
    '',
    f.message,
    '',
    '---',
    '이 메일은 www.aicnsl.com 문의폼에서 발송되었습니다. 회신하면 문의자에게 전달됩니다.',
  ].join('\n');

  try {
    await ses.send(
      new SendEmailCommand({
        FromEmailAddress: process.env.FROM_EMAIL,
        Destination: { ToAddresses: [process.env.TO_EMAIL as string] },
        ReplyToAddresses: [oneLine(f.email)],
        Content: {
          Simple: {
            Subject: { Data: subject, Charset: 'UTF-8' },
            Body: { Text: { Data: text, Charset: 'UTF-8' } },
          },
        },
      }),
    );
    return reply(200, { success: true });
  } catch (err) {
    console.error('SES send failed', err);
    return reply(502, { success: false, message: 'send failed' });
  }
};
