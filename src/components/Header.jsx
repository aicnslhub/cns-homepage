import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { IMAGES } from '../constants/images';
import { FEATURES, NAV_ITEMS } from '../constants/site';

const Header = ({ isDarkMode, setIsDarkMode }) => {
  const { pathname } = useLocation();
  // 메뉴를 연 경로를 기억해, 다른 페이지로 이동하면 자동으로 닫힙니다.
  const [openedAt, setOpenedAt] = useState(null);
  const open = openedAt === pathname;

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-[15px] tracking-tight transition-colors ${
      isActive
        ? isDarkMode ? 'text-white font-bold' : 'text-gray-900 font-bold'
        : isDarkMode ? 'text-gray-400 hover:text-white font-medium' : 'text-gray-600 hover:text-gray-900 font-medium'
    }`;

  return (
    <header
      className={`w-full sticky top-0 z-50 backdrop-blur-md border-b ${
        isDarkMode ? 'bg-[#0B0F19]/90 border-gray-800/60' : 'bg-white/90 border-gray-200/80'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center shrink-0 rounded focus-ring" aria-label="AICNSL 홈으로">
          <img
            src={isDarkMode ? IMAGES.logoWhite : IMAGES.logoBlack}
            alt="AICNSL"
            width="480"
            height="122"
            className="h-5 md:h-6 w-auto"
          />
        </Link>

        <nav aria-label="주요 메뉴" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {FEATURES.showAuthEntry && (
            <Link
              to="/login"
              className={`hidden md:inline-flex px-3 py-2 rounded-lg text-sm font-semibold ${
                isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-black'
              }`}
            >
              로그인
            </Link>
          )}
          <button
            type="button"
            onClick={() => setIsDarkMode(!isDarkMode)}
            aria-label={isDarkMode ? '밝은 화면으로 전환' : '어두운 화면으로 전환'}
            aria-pressed={isDarkMode}
            className={`h-10 w-10 inline-flex items-center justify-center rounded-xl border transition ${
              isDarkMode
                ? 'bg-gray-900 border-gray-700 text-yellow-300 hover:bg-gray-800'
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span aria-hidden="true">{isDarkMode ? '🌙' : '☀️'}</span>
          </button>
          <Link
            to="/inquiry"
            className="hidden sm:inline-flex h-10 items-center px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold shadow-sm"
          >
            Contact
          </Link>
          <button
            type="button"
            className={`md:hidden h-10 w-10 inline-flex items-center justify-center rounded-xl border ${
              isDarkMode ? 'border-gray-700 text-gray-200' : 'border-gray-300 text-gray-800'
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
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
          aria-label="모바일 메뉴"
          className={`md:hidden border-t px-4 pb-4 pt-2 ${isDarkMode ? 'border-gray-800 bg-[#0B0F19]' : 'border-gray-200 bg-white'}`}
        >
          <ul className="flex flex-col">
            {[...NAV_ITEMS, { to: '/inquiry', label: 'Contact' }].map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `block px-2 py-3 text-base border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-100'} ${
                      isActive ? 'font-bold text-blue-600' : isDarkMode ? 'text-gray-200' : 'text-gray-800'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
