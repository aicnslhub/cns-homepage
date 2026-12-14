import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { buildHeadTags, getRouteMeta } from '../seo/routes';

const MANAGED =
  'title, meta[name="description"], meta[name="robots"], link[rel="canonical"], link[rel="alternate"][hreflang], meta[property^="og:"], meta[name^="twitter:"], script[type="application/ld+json"]';

// 클라이언트 라우팅 시 <head> 메타 정보를 현재 페이지에 맞게 갱신합니다.
// (첫 로드 HTML은 빌드 시 프리렌더된 값이 이미 들어 있습니다.)
const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    document.documentElement.lang = meta.lang === 'en' ? 'en' : 'ko';
    const head = document.head;
    const current = head.querySelector('title');
    if (current && current.textContent === meta.title && !meta.noindex) return;
    head.querySelectorAll(MANAGED).forEach((el) => el.remove());
    const tpl = document.createElement('template');
    tpl.innerHTML = buildHeadTags(meta);
    head.append(...tpl.content.childNodes);
  }, [pathname]);

  return null;
};

export default Seo;
