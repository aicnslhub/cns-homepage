import { Link } from 'react-router-dom';
import { NAV_ITEMS, SITE } from '../constants/site';
import { useLang } from '../i18n';

const Footer = ({ isDarkMode }) => {
  const { lang, L } = useLang();
  const en = lang === 'en';
  const info = (
    en
      ? [
          ['Company', `${SITE.nameEn} (${SITE.legalName})`],
          ['CEO', SITE.ceo],
          ['Business No.', SITE.bizNumber],
          ['Address', SITE.address],
          ['Phone', SITE.phone],
          ['Email', SITE.contactEmail],
        ]
      : [
          ['상호', `${SITE.legalName} (${SITE.name})`],
          ['대표', SITE.ceo],
          ['사업자등록번호', SITE.bizNumber],
          ['주소', SITE.address],
          ['전화', SITE.phone],
          ['이메일', SITE.contactEmail],
        ]
  ).filter(([, v]) => v);
  const emailKey = en ? 'Email' : '이메일';

  return (
    <footer
      className={`w-full border-t mt-24 md:mt-32 ${
        isDarkMode ? 'border-gray-800 bg-gray-950/40 text-gray-400' : 'border-gray-200 bg-gray-100 text-gray-600'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-10 grid gap-8 md:grid-cols-[1.4fr_1fr] text-sm">
        <div className="space-y-3">
          <p className={`font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>{en ? SITE.nameEn : SITE.legalName}</p>
          <p className="leading-relaxed max-w-md">{en ? SITE.taglineEn : SITE.tagline}</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
            {info.map(([k, v]) => (
              <li key={k}>
                <span className="opacity-70">{k}</span>{' '}
                {k === emailKey ? <a href={`mailto:${v}`} className="hover:underline">{v}</a> : v}
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label={en ? 'Footer menu' : '하단 메뉴'} className="flex flex-wrap md:justify-end gap-x-5 gap-y-2 content-start">
          {NAV_ITEMS.map((n) => (
            <Link key={n.to} to={L(n.to)} className="hover:underline">
              {n.label}
            </Link>
          ))}
          <Link to={L('/privacy')} className={`font-bold hover:underline ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>
            {en ? 'Privacy Policy' : '개인정보처리방침'}
          </Link>
        </nav>
      </div>
      <div className={`border-t ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <p className="max-w-6xl mx-auto px-4 md:px-6 py-5 text-xs">
          © {new Date().getFullYear()} {SITE.nameEn} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
