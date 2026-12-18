import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../constants/site';
import { Card, Eyebrow, Lead } from '../components/ui';
import { useLang } from '../i18n';

const COPY = {
  ko: {
    types: ['기관 도입 문의', '실증(PoC) 협력', '공동 연구·기술 제휴', '정부·지자체 과제 협력', '기타'],
    title: '도입·협력 문의',
    lead: '기관 도입, 실증(PoC), 공동 연구, 기술 제휴 등 무엇이든 편하게 남겨 주세요. 담당자가 확인 후 회신드립니다.',
    org: '기관·회사명', orgPh: '예: OO시 정신건강복지센터',
    name: '담당자 성함', phone: '연락처', phonePh: '010-0000-0000',
    email: '이메일', emailPh: 'name@agency.go.kr',
    type: '문의 유형', message: '문의 내용', messagePh: '도입 대상, 예상 규모, 희망 일정 등을 간단히 적어 주세요.',
    consentTitle: '개인정보 수집·이용 안내',
    consent: [
      '수집 항목: 기관·회사명, 담당자 성함, 연락처, 이메일, 문의 내용',
      '이용 목적: 문의 확인 및 회신',
      '보유 기간: 문의 처리 완료 후 1년 (관계 법령에 따라 보존이 필요한 경우 해당 기간)',
      '동의를 거부할 수 있으나, 거부 시 문의 접수가 어렵습니다.',
    ],
    agree: '개인정보 수집·이용에 동의합니다. (필수)', policy: '개인정보처리방침',
    submit: '메일로 문의 보내기',
    sent: '메일 앱이 열렸습니다. 내용을 확인하신 뒤 보내기를 눌러 주세요. 메일 앱이 열리지 않으면 아래 주소로 직접 보내 주세요.',
    hint: '버튼을 누르면 작성한 내용이 담긴 메일 앱이 열립니다.',
    sendNow: '문의 보내기', sending: '보내는 중…',
    ok: '문의가 접수되었습니다. 담당자가 확인 후 입력하신 이메일로 회신드립니다.',
    fail: '전송에 실패했습니다. 잠시 후 다시 시도하시거나 아래 주소로 메일을 보내 주세요.',
    hintNow: '문의 내용은 담당자 메일로 바로 전달됩니다. 메일로 직접 보내셔도 됩니다.',
    subject: (f) => `[홈페이지 문의] ${f.type} - ${f.org}`,
    body: (f) => [`기관명: ${f.org}`, `담당자: ${f.name}`, `연락처: ${f.phone}`, `이메일: ${f.email}`, `문의 유형: ${f.type}`],
  },
  en: {
    types: ['Adoption by an institution', 'Pilot (PoC) partnership', 'Joint research / technology partnership', 'Government or public project', 'Other'],
    title: 'Contact us',
    lead: 'Tell us about adoption, pilots (PoC), joint research or technology partnerships. Our team will review your message and get back to you.',
    org: 'Organization', orgPh: 'e.g. City Mental Health Center',
    name: 'Your name', phone: 'Phone', phonePh: '+82 10-0000-0000',
    email: 'Email', emailPh: 'name@organization.org',
    type: 'Inquiry type', message: 'Message', messagePh: 'Briefly describe the target users, expected scale and preferred timeline.',
    consentTitle: 'Collection and use of personal information',
    consent: [
      'Items collected: organization, name, phone, email, message',
      'Purpose: reviewing and replying to your inquiry',
      'Retention: one year after the inquiry is resolved (or longer where required by law)',
      'You may decline, but we will not be able to receive your inquiry.',
    ],
    agree: 'I agree to the collection and use of my personal information. (Required)', policy: 'Privacy Policy',
    submit: 'Send by email',
    sent: 'Your email app has opened. Please check the message and press send. If it did not open, email us directly at the address below.',
    hint: 'Pressing the button opens your email app with your message filled in.',
    sendNow: 'Send inquiry', sending: 'Sending…',
    ok: 'Thank you. Your inquiry has been received and we will reply to the email you provided.',
    fail: 'Sending failed. Please try again later or email us at the address below.',
    hintNow: 'Your message goes straight to our team. You can also email us directly.',
    subject: (f) => `[Website inquiry] ${f.type} - ${f.org}`,
    body: (f) => [`Organization: ${f.org}`, `Name: ${f.name}`, `Phone: ${f.phone}`, `Email: ${f.email}`, `Type: ${f.type}`],
  },
  ja: {
    types: ['機関・企業での導入', '実証（PoC）での協力', '共同研究・技術提携', '政府・自治体プロジェクトでの協力', 'その他'],
    title: '導入・協業のお問い合わせ',
    lead: '機関での導入、実証（PoC）、共同研究、技術提携など、お気軽にご相談ください。担当者が確認のうえ、ご連絡いたします。',
    org: '機関・会社名', orgPh: '例：〇〇市 精神保健福祉センター',
    name: 'ご担当者名', phone: '電話番号', phonePh: '+81 90-0000-0000',
    email: 'メールアドレス', emailPh: 'name@organization.jp',
    type: 'お問い合わせ種別', message: 'お問い合わせ内容', messagePh: '対象となる利用者、想定規模、ご希望のスケジュールなどを簡単にご記入ください。',
    consentTitle: '個人情報の収集・利用について',
    consent: [
      '収集項目：機関・会社名、ご担当者名、電話番号、メールアドレス、お問い合わせ内容',
      '利用目的：お問い合わせ内容の確認およびご回答',
      '保有期間：お問い合わせ対応完了後1年間（法令により保存が必要な場合はその期間）',
      '同意を拒否することもできますが、その場合はお問い合わせをお受けできません。',
    ],
    agree: '個人情報の収集・利用に同意します。（必須）', policy: '個人情報処理方針',
    submit: 'メールで問い合わせる',
    sent: 'メールアプリが開きました。内容をご確認のうえ、送信してください。メールアプリが開かない場合は、下記アドレスへ直接お送りください。',
    hint: 'ボタンを押すと、入力内容が入ったメールアプリが開きます。',
    sendNow: '送信する', sending: '送信中…',
    ok: 'お問い合わせを受け付けました。担当者が確認のうえ、ご入力のメールアドレスへご連絡いたします。',
    fail: '送信に失敗しました。時間をおいて再度お試しいただくか、下記アドレスへメールでお送りください。',
    hintNow: 'お問い合わせ内容は担当者へ直接届きます。メールで直接お送りいただくこともできます。',
    subject: (f) => `[Webサイトお問い合わせ] ${f.type} - ${f.org}`,
    body: (f) => [`機関・会社名: ${f.org}`, `ご担当者: ${f.name}`, `電話番号: ${f.phone}`, `メール: ${f.email}`, `種別: ${f.type}`],
  },
};

// SITE.inquiryEndpoint(Amplify 함수 + SES)가 있으면 aicnsl@outlook.kr 로 바로 발송하고,
// 없으면 작성한 내용을 담아 사용자의 메일 앱(mailto)을 엽니다.
const InquiryForm = ({ isDarkMode }) => {
  const { lang, L } = useLang();
  const c = COPY[lang];
  const [form, setForm] = useState({ org: '', name: '', phone: '', email: '', type: c.types[0], message: '', agree: false, botcheck: '' });
  const [sent, setSent] = useState(false);
  // idle | sending | ok | error
  const [status, setStatus] = useState('idle');
  const direct = Boolean(SITE.inquiryEndpoint);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const mailtoHref = () => {
    const subject = c.subject(form);
    const body = [...c.body(form), '', form.message].join('\n');
    return `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!direct) {
      window.location.href = mailtoHref();
      setSent(true);
      return;
    }
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch(SITE.inquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          org: form.org,
          name: form.name,
          phone: form.phone,
          email: form.email,
          type: form.type,
          message: form.message,
          subject: c.subject(form),
          lang,
          botcheck: form.botcheck,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.message || `HTTP ${res.status}`);
      setStatus('ok');
      setForm((f) => ({ ...f, message: '' }));
    } catch {
      setStatus('error');
    }
  };

  const statusText = direct
    ? { idle: c.hintNow, sending: c.sending, ok: c.ok, error: c.fail }[status]
    : sent ? c.sent : c.hint;

  const field = `w-full border rounded-xl px-4 py-3 text-base outline-none transition focus:ring-2 focus:ring-blue-500/40 ${
    isDarkMode ? 'bg-gray-950 border-gray-700 text-gray-100 focus:border-blue-500' : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
  }`;
  const label = `block text-sm font-bold mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`;
  const muted = isDarkMode ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className="tab-page max-w-2xl mx-auto space-y-10">
      <section aria-labelledby="inquiry-title" className="text-center space-y-4 reveal-1">
        <Eyebrow>Contact</Eyebrow>
        <h1 id="inquiry-title" className={`text-3xl md:text-4xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          {c.title}
        </h1>
        <Lead isDarkMode={isDarkMode}>{c.lead}</Lead>
      </section>

      <Card isDarkMode={isDarkMode} as="form" onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5 shadow-lg reveal-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="org" className={label}>{c.org} <span className="text-red-500" aria-hidden="true">*</span></label>
            <input id="org" name="org" required autoComplete="organization" value={form.org} onChange={onChange} className={field} placeholder={c.orgPh} />
          </div>
          <div>
            <label htmlFor="name" className={label}>{c.name} <span className="text-red-500" aria-hidden="true">*</span></label>
            <input id="name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className={field} />
          </div>
          <div>
            <label htmlFor="phone" className={label}>{c.phone}</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={onChange} className={field} placeholder={c.phonePh} />
          </div>
          <div>
            <label htmlFor="email" className={label}>{c.email} <span className="text-red-500" aria-hidden="true">*</span></label>
            <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className={field} placeholder={c.emailPh} />
          </div>
        </div>

        <div>
          <label htmlFor="type" className={label}>{c.type}</label>
          <select id="type" name="type" value={form.type} onChange={onChange} className={field}>
            {c.types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className={label}>{c.message} <span className="text-red-500" aria-hidden="true">*</span></label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            value={form.message}
            onChange={onChange}
            className={`${field} resize-y leading-relaxed`}
            placeholder={c.messagePh}
          />
        </div>

        <div className={`rounded-xl border p-4 space-y-3 text-sm ${isDarkMode ? 'border-gray-800 bg-gray-950/60' : 'border-gray-200 bg-gray-50'}`}>
          <p className={`font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{c.consentTitle}</p>
          <ul className={`space-y-1 leading-relaxed ${muted}`}>
            {c.consent.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input type="checkbox" name="agree" required checked={form.agree} onChange={onChange} className="mt-0.5 h-5 w-5 accent-blue-600" />
            <span className={isDarkMode ? 'text-gray-200' : 'text-gray-800'}>
              {c.agree}{' '}
              <Link to={L('/privacy')} className="text-blue-600 underline">
                {c.policy}
              </Link>
            </span>
          </label>
        </div>

        {/* 스팸 봇 차단용 숨은 필드 */}
        <input type="text" name="botcheck" value={form.botcheck} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full min-h-12 py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-wait rounded-xl text-base font-bold text-white shadow-md"
        >
          {direct ? (status === 'sending' ? c.sending : c.sendNow) : c.submit}
        </button>

        <p className={`text-sm text-center leading-relaxed ${muted}`} role="status" aria-live="polite">
          <span className={status === 'error' ? 'text-red-500 font-bold' : status === 'ok' ? 'text-green-600 font-bold' : ''}>{statusText}</span>
          <br />
          <a href={`mailto:${SITE.contactEmail}`} className="font-bold text-blue-600 hover:underline">
            {SITE.contactEmail}
          </a>
        </p>
      </Card>
    </div>
  );
};

// 언어를 바꾸면 입력 상태(문의 유형 등)를 새로 시작합니다.
const Inquiry = (props) => {
  const { lang } = useLang();
  return <InquiryForm key={lang} {...props} />;
};

export default Inquiry;
