/* eslint-disable react-refresh/only-export-components -- 빌드 전용 모듈 */
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { buildHeadTags, getRouteMeta, PUBLIC_ROUTES, NOT_FOUND_META } from './seo/routes';

// 빌드 단계(scripts/prerender.mjs)에서만 사용: 공개 페이지를 정적 HTML로 미리 렌더링합니다.
export const render = (url) => ({
  html: renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  ),
  head: buildHeadTags(url === '/404' ? NOT_FOUND_META : getRouteMeta(url)),
});

export { PUBLIC_ROUTES };
export { BUSINESS_AREAS, BUSINESS_AREAS_EN, BUSINESS_AREAS_JA, FAQS } from './seo/content';
export { SITE } from './constants/site';
