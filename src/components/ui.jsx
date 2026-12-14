import { Link } from 'react-router-dom';
import { useLang } from '../i18n';

// 작은 대문자 라벨은 글자 앞 여백(사이드 베어링) 때문에 큰 제목보다 오른쪽으로 들어가 보입니다.
// 왼쪽을 아주 조금 당겨 제목·본문·버튼과 시각적으로 같은 선에 맞춥니다.
export const Eyebrow = ({ children }) => (
  <p className="-ml-[0.06em] text-xs md:text-sm font-bold text-blue-600 uppercase tracking-[0.14em]">{children}</p>
);

export const SectionTitle = ({ as: Tag = 'h2', children, isDarkMode, className = '' }) => (
  <Tag
    className={`text-2xl md:text-4xl font-black tracking-tight leading-snug ${
      isDarkMode ? 'text-white' : 'text-gray-900'
    } ${className}`}
  >
    {children}
  </Tag>
);

export const Lead = ({ children, isDarkMode, className = '' }) => (
  <p className={`text-base md:text-lg leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${className}`}>
    {children}
  </p>
);

export const Card = ({ children, isDarkMode, className = '', as: Tag = 'div', ...rest }) => (
  <Tag
    className={`border rounded-2xl ${isDarkMode ? 'bg-gray-900/60 border-gray-800' : 'bg-white border-gray-200'} ${className}`}
    {...rest}
  >
    {children}
  </Tag>
);

export const PrimaryLink = ({ to, children, className = '' }) => (
  <Link
    to={to}
    className={`inline-flex items-center justify-center min-h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm md:text-base shadow-md transition ${className}`}
  >
    {children}
  </Link>
);

export const SecondaryLink = ({ to, children, isDarkMode, className = '' }) => (
  <Link
    to={to}
    className={`inline-flex items-center justify-center min-h-12 px-6 rounded-xl border font-bold text-sm md:text-base transition ${
      isDarkMode
        ? 'bg-gray-900/80 border-gray-700 text-gray-200 hover:bg-gray-800'
        : 'bg-white/80 border-gray-300 text-gray-800 hover:bg-white'
    } ${className}`}
  >
    {children}
  </Link>
);

export const Notice = ({ children, isDarkMode }) => (
  <p
    className={`text-sm leading-relaxed rounded-xl border px-4 py-3 ${
      isDarkMode ? 'border-gray-800 bg-gray-900/50 text-gray-400' : 'border-gray-200 bg-gray-50 text-gray-600'
    }`}
  >
    {children}
  </p>
);

const CTA = {
  ko: {
    title: '함께 실증하고 만들어 갈 파트너를 찾습니다',
    desc: '기관 도입, 실증(PoC), 공동 연구, 기술 제휴를 편하게 문의해 주세요.',
    button: '도입 문의하기',
  },
  en: {
    title: 'Looking for partners to pilot and build with us',
    desc: 'Get in touch about adoption, pilots (PoC), joint research or technology partnerships.',
    button: 'Contact us',
  },
  ja: {
    title: '共に実証し、つくり上げるパートナーを探しています',
    desc: '機関への導入、実証（PoC）、共同研究、技術提携について、お気軽にお問い合わせください。',
    button: 'お問い合わせ',
  },
};

export const CtaBanner = ({ isDarkMode }) => {
  const { lang, L } = useLang();
  const c = CTA[lang];
  return (
    <section
      aria-labelledby="cta-title"
      className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white px-6 py-12 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6"
    >
      <div className="space-y-2">
        <h2 id="cta-title" className="text-2xl md:text-3xl font-black tracking-tight">
          {c.title}
        </h2>
        <p className="text-blue-100 text-base">{c.desc}</p>
      </div>
      <Link
        to={L('/inquiry')}
        className={`inline-flex items-center justify-center min-h-12 px-7 rounded-xl font-bold shrink-0 ${
          isDarkMode ? 'bg-gray-950 text-white hover:bg-black' : 'bg-white text-blue-700 hover:bg-blue-50'
        }`}
      >
        {c.button}
      </Link>
    </section>
  );
};
