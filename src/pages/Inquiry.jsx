import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../constants/site';
import { Card, Eyebrow, Lead } from '../components/ui';

const TYPES = ['기관 도입 문의', '실증(PoC) 협력', '공동 연구·기술 제휴', '정부·지자체 과제 협력', '기타'];

const EMPTY = { org: '', name: '', phone: '', email: '', type: TYPES[0], message: '', agree: false };

// 현재는 서버 전송 기능이 없으므로, 작성한 내용을 담아 사용자의 메일 앱을 엽니다.
// 추후 문의 접수 API가 준비되면 handleSubmit 안의 전송 부분만 교체하면 됩니다.
const Inquiry = ({ isDarkMode }) => {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const mailtoHref = () => {
    const subject = `[홈페이지 문의] ${form.type} - ${form.org}`;
    const body = [
      `기관명: ${form.org}`,
      `담당자: ${form.name}`,
      `연락처: ${form.phone}`,
      `이메일: ${form.email}`,
      `문의 유형: ${form.type}`,
      '',
      form.message,
    ].join('\n');
    return `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = mailtoHref();
    setSent(true);
  };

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
          도입·협력 문의
        </h1>
        <Lead isDarkMode={isDarkMode}>
          기관 도입, 실증(PoC), 공동 연구, 기술 제휴 등 무엇이든 편하게 남겨 주세요. 담당자가 확인 후 회신드립니다.
        </Lead>
      </section>

      <Card isDarkMode={isDarkMode} as="form" onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5 shadow-lg reveal-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="org" className={label}>기관·회사명 <span className="text-red-500" aria-hidden="true">*</span></label>
            <input id="org" name="org" required autoComplete="organization" value={form.org} onChange={onChange} className={field} placeholder="예: OO시 정신건강복지센터" />
          </div>
          <div>
            <label htmlFor="name" className={label}>담당자 성함 <span className="text-red-500" aria-hidden="true">*</span></label>
            <input id="name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className={field} />
          </div>
          <div>
            <label htmlFor="phone" className={label}>연락처</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={onChange} className={field} placeholder="010-0000-0000" />
          </div>
          <div>
            <label htmlFor="email" className={label}>이메일 <span className="text-red-500" aria-hidden="true">*</span></label>
            <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className={field} placeholder="name@agency.go.kr" />
          </div>
        </div>

        <div>
          <label htmlFor="type" className={label}>문의 유형</label>
          <select id="type" name="type" value={form.type} onChange={onChange} className={field}>
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className={label}>문의 내용 <span className="text-red-500" aria-hidden="true">*</span></label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            value={form.message}
            onChange={onChange}
            className={`${field} resize-y leading-relaxed`}
            placeholder="도입 대상, 예상 규모, 희망 일정 등을 간단히 적어 주세요."
          />
        </div>

        <div className={`rounded-xl border p-4 space-y-3 text-sm ${isDarkMode ? 'border-gray-800 bg-gray-950/60' : 'border-gray-200 bg-gray-50'}`}>
          <p className={`font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>개인정보 수집·이용 안내</p>
          <ul className={`space-y-1 leading-relaxed ${muted}`}>
            <li>수집 항목: 기관·회사명, 담당자 성함, 연락처, 이메일, 문의 내용</li>
            <li>이용 목적: 문의 확인 및 회신</li>
            <li>보유 기간: 문의 처리 완료 후 1년 (관계 법령에 따라 보존이 필요한 경우 해당 기간)</li>
            <li>동의를 거부할 수 있으나, 거부 시 문의 접수가 어렵습니다.</li>
          </ul>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input type="checkbox" name="agree" required checked={form.agree} onChange={onChange} className="mt-0.5 h-5 w-5 accent-blue-600" />
            <span className={isDarkMode ? 'text-gray-200' : 'text-gray-800'}>
              개인정보 수집·이용에 동의합니다. (필수){' '}
              <Link to="/privacy" className="text-blue-600 underline">
                개인정보처리방침
              </Link>
            </span>
          </label>
        </div>

        <button type="submit" className="w-full min-h-12 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl text-base font-bold text-white shadow-md">
          메일로 문의 보내기
        </button>

        <p className={`text-sm text-center leading-relaxed ${muted}`} role="status" aria-live="polite">
          {sent
            ? '메일 앱이 열렸습니다. 내용을 확인하신 뒤 보내기를 눌러 주세요. 메일 앱이 열리지 않으면 아래 주소로 직접 보내 주세요.'
            : '버튼을 누르면 작성한 내용이 담긴 메일 앱이 열립니다.'}
          <br />
          <a href={`mailto:${SITE.contactEmail}`} className="font-bold text-blue-600 hover:underline">
            {SITE.contactEmail}
          </a>
        </p>
      </Card>
    </div>
  );
};

export default Inquiry;
