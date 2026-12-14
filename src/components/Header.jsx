import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IMAGES } from '../constants/images';
import { FEATURES, NAV_ITEMS } from '../constants/site';
import { localize, useLang } from '../i18n';

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

// KO / EN / JA 전환: 같은 페이지의 다른 언어 주소로 이동
const LangToggle = ({ isDarkMode, lang, base }) => {
  const item = (code, label, title) => {
    const active = lang === code;
    return (
      <Link
        to={localize(base, code)}
        hrefLang={code}
        lang={code}
        aria-current={active ? 'true' : undefined}
        title={title}
        className={`h-7 min-w-[32px] px-1.5 sm:px-2 inline-flex items-center justify-center rounded-full text-[12px] font-semibold tracking-wide transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 ${
          active
            ? isDarkMode ? 'bg-white text-gray-900' : 'bg-gray-900 text-white'
            : isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        {label}
      </Link>
    );
  };
  return (
    <div
      role="group"
      aria-label={{ ko: '언어 선택', en: 'Language', ja: '言語' }[lang]}
      className={`inline-flex items-center gap-0.5 p-0.5 rounded-full border ${isDarkMode ? 'border-white/15' : 'border-gray-200'}`}
    >
      {item('ko', 'KO', '한국어')}
      {item('en', 'EN', 'English')}
      {item('ja', 'JA', '日本語')}
    </div>
  );
};

const Header = ({ isDarkMode }) => {
  const { pathname } = useLocation();
  const { lang, L, base } = useLang();
  const T = {
    ko: { home: 'AICNSL 홈으로', main: '주요 메뉴', mobile: '모바일 메뉴', open: '메뉴 열기', close: '메뉴 닫기' },
    en: { home: 'AICNSL home', main: 'Main menu', mobile: 'Mobile menu', open: 'Open menu', close: 'Close menu' },
    ja: { home: 'AICNSL ホーム', main: 'メインメニュー', mobile: 'モバイルメニュー', open: 'メニューを開く', close: 'メニューを閉じる' },
  }[lang];
  // 현재 메뉴 판별: 언어 접두어와 끝 슬래시(/en/ 등)를 무시하고 비교
  const current = base.replace(/\/+$/, '') || '/';
  const isActive = (item) => (item.end ? current === item.to : current === item.to || current.startsWith(`${item.to}/`));
  // 메뉴를 연 경로를 기억해, 다른 페이지로 이동하면 자동으로 닫힙니다.
  const [openedAt, setOpenedAt] = useState(null);
  const open = openedAt === pathname;

  const linkClass = (isActive) =>
    `relative px-3.5 py-2 rounded-full text-[15px] font-semibold tracking-tight transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 ${
      isActive
        ? isDarkMode ? 'text-white bg-white/10' : 'text-blue-700 bg-blue-50'
        : isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
    }`;

  // 오른쪽 끝 버튼(로그인 자리): 테마에 맞춘 단색 버튼 (라이트=검정, 다크=흰색), 이중 테두리 없이 얇은 포커스 표시만
  const contactBtn = `group items-center justify-center gap-1.5 rounded-lg font-semibold tracking-tight transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
    isDarkMode
      ? 'bg-white text-gray-900 hover:bg-gray-200 focus-visible:ring-white/60 focus-visible:ring-offset-[#0B0F19]'
      : 'bg-gray-900 text-white hover:bg-gray-700 focus-visible:ring-gray-900/40 focus-visible:ring-offset-white'
  }`;

  const ghostBtn = `h-10 w-10 inline-flex items-center justify-center rounded-full transition ${
    isDarkMode ? 'text-gray-300 hover:text-white hover:bg-white/10' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
  }`;

  return (
    <header
      className={`w-full sticky top-0 z-50 backdrop-blur-md border-b ${
        isDarkMode ? 'bg-[#0B0F19]/85 border-white/10' : 'bg-white/85 border-gray-200/80'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 md:h-[72px] grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-4">
        <Link to={L('/')} className="justify-self-start flex items-center rounded focus-ring" aria-label={T.home}>
          <img
            src={isDarkMode ? IMAGES.logoWhite : IMAGES.logoBlack}
            alt="AICNSL"
            width="480"
            height="122"
            className="h-5 md:h-6 w-auto"
          />
        </Link>

        <nav aria-label={T.main} className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link key={item.to} to={L(item.to)} aria-current={isActive(item) ? 'page' : undefined} className={linkClass(isActive(item))}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="justify-self-end flex items-center gap-1.5">
          <LangToggle isDarkMode={isDarkMode} lang={lang} base={base} />
          {/* 오른쪽 끝: 추후 로그인 버튼 자리 (FEATURES.showAuthEntry=true일 때만 표시) */}
          {FEATURES.showAuthEntry && (
            <Link to="/login" className={`hidden md:inline-flex ml-1.5 h-9 px-4 text-[13.5px] ${contactBtn}`}>
              Login
              <Arrow />
            </Link>
          )}
          <button
            type="button"
            className={`md:hidden ${ghostBtn}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? T.close : T.open}
            onClick={() => setOpenedAt(open ? null : pathname)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={T.mobile}
          className={`md:hidden border-t px-4 pt-3 pb-5 ${isDarkMode ? 'border-white/10 bg-[#0B0F19]' : 'border-gray-200 bg-white'}`}
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={L(item.to)}
                  aria-current={isActive(item) ? 'page' : undefined}
                  className={
                    `flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 ${
                      isActive(item)
                        ? isDarkMode ? 'bg-white/10 text-white' : 'bg-blue-50 text-blue-700'
                        : isDarkMode ? 'text-gray-200 hover:bg-white/5' : 'text-gray-800 hover:bg-gray-50'
                    }`
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {FEATURES.showAuthEntry && (
            <Link to="/login" className={`mt-4 flex h-12 text-[15px] rounded-xl ${contactBtn}`}>
              Login
              <Arrow />
            </Link>
          )}
        </nav>
      )}
    </header>
  );
};

export default Header;
