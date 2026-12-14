import { lazy, Suspense, useEffect, useState } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';

import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import Footer from './components/Footer';
import Seo from './components/Seo';
import { FEATURES } from './constants/site';

import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Inquiry from './pages/Inquiry';
import Faq from './pages/Faq';
import Onforge from './pages/Onforge';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';

// 로그인·관리자·앱 화면은 공개 페이지와 분리해 필요할 때만 불러옵니다. (기능은 그대로 유지)
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const AppLogin = lazy(() => import('./pages/app/AppLogin'));
const AppRecorder = lazy(() => import('./pages/app/AppRecorder'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminClients = lazy(() => import('./pages/admin/AdminClients'));
const AdminReport = lazy(() => import('./pages/admin/AdminReport'));

const THEME_KEY = 'aicnsl_theme';

const PublicLayout = ({ isDarkMode, setIsDarkMode, lang }) => (
  <div
    lang={lang}
    className={`w-full min-h-screen flex flex-col antialiased ${
      isDarkMode ? 'bg-[#0B0F19] text-gray-100' : 'bg-gray-50 text-gray-800'
    }`}
  >
    <a
      href="#main"
      className="skip-link"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById('main')?.focus();
      }}
    >
      {{ en: 'Skip to content', ja: '本文へ移動' }[lang] ?? '본문 바로가기'}
    </a>
    <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
    <main id="main" tabIndex={-1} className="page-container flex-1 max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-12 outline-none">
      <Outlet />
    </main>
    <Footer isDarkMode={isDarkMode} />
  </div>
);

const App = () => {
  const [isDarkMode, setIsDarkModeState] = useState(false);

  // 테마는 사용자 기기 설정(prefers-color-scheme)을 따릅니다. 프리렌더 HTML과의 불일치를 피하려고 화면이 뜬 뒤 적용합니다.
  useEffect(() => {
    try {
      localStorage.removeItem(THEME_KEY); // 예전 수동 테마 저장값 정리
    } catch {
      /* 저장소 접근 불가 환경은 무시 */
    }
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return undefined;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 하이드레이션 이후 기기 설정 반영
    setIsDarkModeState(mq.matches);
    const onChange = (e) => setIsDarkModeState(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // 관리자·앱 화면의 테마 버튼용(저장하지 않음, 새로고침하면 기기 설정으로 돌아감)
  const setIsDarkMode = (v) => setIsDarkModeState(v);

  const t = { isDarkMode, setIsDarkMode };

  return (
    <>
      <Seo />
      <Suspense fallback={null}>
        <Routes>
          {/* 공개 홈페이지 */}
          <Route element={<PublicLayout {...t} lang="ko" />}>
            <Route path="/" element={<Home {...t} />} />
            <Route path="/home" element={<Home {...t} />} />
            <Route path="/about" element={<About {...t} />} />
            <Route path="/products" element={<Products {...t} />} />
            <Route path="/faq" element={<Faq {...t} />} />
            <Route path="/onforge" element={<Onforge {...t} />} />
            <Route path="/inquiry" element={<Inquiry {...t} />} />
            <Route path="/privacy" element={<Privacy {...t} />} />
            <Route path="*" element={<NotFound {...t} />} />
          </Route>

          {/* 영어 공개 페이지 (/en/...) */}
          <Route path="/en" element={<PublicLayout {...t} lang="en" />}>
            <Route index element={<Home {...t} />} />
            <Route path="about" element={<About {...t} />} />
            <Route path="products" element={<Products {...t} />} />
            <Route path="faq" element={<Faq {...t} />} />
            <Route path="onforge" element={<Onforge {...t} />} />
            <Route path="inquiry" element={<Inquiry {...t} />} />
            <Route path="privacy" element={<Privacy {...t} />} />
            <Route path="*" element={<NotFound {...t} />} />
          </Route>

          {/* 일본어 공개 페이지 (/ja/...) */}
          <Route path="/ja" element={<PublicLayout {...t} lang="ja" />}>
            <Route index element={<Home {...t} />} />
            <Route path="about" element={<About {...t} />} />
            <Route path="products" element={<Products {...t} />} />
            <Route path="faq" element={<Faq {...t} />} />
            <Route path="onforge" element={<Onforge {...t} />} />
            <Route path="inquiry" element={<Inquiry {...t} />} />
            <Route path="privacy" element={<Privacy {...t} />} />
            <Route path="*" element={<NotFound {...t} />} />
          </Route>

          {/* 웹 관리자 로그인 (공개 메뉴에서는 숨김, 직접 주소로만 접근) */}
          <Route path="/login" element={<Login {...t} />} />

          {/* 회원가입: FEATURES.showAuthEntry 가 true일 때만 열림 */}
          <Route
            path="/register"
            element={FEATURES.showAuthEntry ? <Register {...t} /> : <Navigate to="/login" replace />}
          />

          {/* 웹 관리자 페이지 */}
          <Route
            element={
              <ProtectedRoute loginPath="/login" requiredKey="cns_web_login" roleKey="cns_web_role" requiredRoles={['admin']} />
            }
          >
            <Route path="/admin" element={<AdminDashboard mode="web" basePath="/admin" {...t} />} />
            <Route path="/admin/clients" element={<AdminClients mode="web" basePath="/admin" {...t} />} />
            <Route path="/admin/report/:clientId" element={<AdminReport mode="web" basePath="/admin" {...t} />} />
          </Route>

          {/* 앱 로그인 */}
          <Route path="/app" element={<Navigate to="/app/login" replace />} />
          <Route path="/app/login" element={<AppLogin {...t} />} />

          {/* 앱 녹음 화면 */}
          <Route
            element={
              <ProtectedRoute loginPath="/app/login" requiredKey="cns_app_login" roleKey="cns_app_role" requiredRoles={['admin', 'recorder']} />
            }
          >
            <Route path="/app/record" element={<AppRecorder {...t} />} />
          </Route>

          {/* 앱 관리자 페이지 */}
          <Route
            element={
              <ProtectedRoute loginPath="/app/login" requiredKey="cns_app_login" roleKey="cns_app_role" requiredRoles={['admin']} />
            }
          >
            <Route path="/app/admin" element={<AdminDashboard mode="app" basePath="/app/admin" {...t} />} />
            <Route path="/app/admin/clients" element={<AdminClients mode="app" basePath="/app/admin" {...t} />} />
            <Route path="/app/admin/report/:clientId" element={<AdminReport mode="app" basePath="/app/admin" {...t} />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
};

export default App;
