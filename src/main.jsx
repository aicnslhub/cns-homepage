import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';

import App from './App.jsx';
import './index.css';

// 검수용 미리보기 빌드(VITE_PREVIEW=1)에서만 HashRouter 사용. 운영 빌드는 BrowserRouter.
const router = import.meta.env.VITE_PREVIEW ? HashRouter : BrowserRouter;

const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    {React.createElement(router, null, <App />)}
  </React.StrictMode>
);

// 빌드 시 미리 렌더링된 페이지(같은 경로)면 hydrate, 아니면(로그인·관리자 등) 새로 렌더링합니다.
const normalize = (p) => (p === '/home' ? '/' : p.replace(/\/+$/, '') || '/');
const prerendered = container.dataset.prerendered;
if (!import.meta.env.VITE_PREVIEW && prerendered && prerendered === normalize(window.location.pathname)) {
  hydrateRoot(container, app);
} else {
  container.innerHTML = '';
  createRoot(container).render(app);
}
