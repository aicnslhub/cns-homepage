import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { IMAGES } from '../constants/images';
import { FEATURES, NAV_ITEMS } from '../constants/site';

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

const Header = ({ isDarkMode }) => {
  const { pathname } = useLocation();
  // 메뉴를 연 경로를 기억해, 다른 페이지로 이동하면 자동으로 닫힙니다.
  const [openedAt, setOpenedAt] = useState(null);
  const open = openedAt === pathname;

  const linkClass = ({ isActive }) =>
    `relative px-3.5 py-2 rounded-full text-[15px] font-semibold tracking-tight transition-colors ${
      isActive
        ? isDarkMode ? 'text-white bg-white/10' : 'text-blue-700 bg-blue-50'
        : isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
    }`;

  // Contact: 테마에 맞춘 단색 버튼 (라이트=검정, 다크=흰색), 이중 테두리 없이 얇은 포커스 표시만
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
        <Link to="/" className="justify-self-start flex items-center rounded focus-ring" aria-label="AICNSL 홈으로">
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

        <div className="justify-self-end flex items-center gap-1.5">
          {FEATURES.showAuthEntry && (
            <Link
              to="/login"
              className={`hidden md:inline-flex px-3 py-2 rounded-full text-sm font-semibold ${
                isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-black'
              }`}
            >
              로그인
            </Link>
          )}
          <Link
            to="/inquiry"
            className={`hidden sm:inline-flex h-9 px-4 text-[13.5px] ${contactBtn}`}
          >
            Contact
            <Arrow />
          </Link>
          <button
            type="button"
            className={`md:hidden ${ghostBtn}`}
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
          className={`md:hidden border-t px-4 pt-3 pb-5 ${isDarkMode ? 'border-white/10 bg-[#0B0F19]' : 'border-gray-200 bg-white'}`}
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold ${
                      isActive
                        ? isDarkMode ? 'bg-white/10 text-white' : 'bg-blue-50 text-blue-700'
                        : isDarkMode ? 'text-gray-200 hover:bg-white/5' : 'text-gray-800 hover:bg-gray-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/inquiry"
            className={`mt-4 flex h-12 text-[15px] rounded-xl ${contactBtn}`}
          >
            Contact
            <Arrow />
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
