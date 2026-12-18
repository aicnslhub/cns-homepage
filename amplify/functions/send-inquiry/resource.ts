import { defineFunction } from '@aws-amplify/backend';

// 홈페이지 문의폼 → SES 로 aicnsl@outlook.kr 에 메일 발송.
// SES 에서 FROM 도메인(aicnsl.com)과, 샌드박스인 동안은 수신 주소도 인증되어 있어야 합니다.
export const sendInquiry = defineFunction({
  name: 'send-inquiry',
  entry: './handler.ts',
  runtime: 22,
  timeoutSeconds: 10,
  memoryMB: 256,
  environment: {
    TO_EMAIL: 'aicnsl@outlook.kr',
    FROM_EMAIL: 'AICNSL 홈페이지 <noreply@aicnsl.com>',
  },
});
