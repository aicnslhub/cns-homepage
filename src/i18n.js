import { useLocation } from 'react-router-dom';

// 공개 페이지 언어: 주소가 /en 으로 시작하면 영어, 아니면 한국어
export const LANGS = ['ko', 'en'];

export const getLang = (pathname = '') => (pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ko');

// 언어 접두어를 뗀 기본 경로 (/en/about → /about, /en → /)
export const stripLang = (pathname = '/') => {
  if (getLang(pathname) !== 'en') return pathname;
  const rest = pathname.slice(3);
  return rest === '' || rest === '/' ? '/' : rest;
};

// 기본 경로를 해당 언어 주소로 (/about → /en/about, / → /en)
export const localize = (path, lang) => {
  if (lang !== 'en') return path;
  if (path === '/' || path === '') return '/en';
  return `/en${path}`;
};

export const useLang = () => {
  const { pathname } = useLocation();
  const lang = getLang(pathname);
  return { lang, L: (path) => localize(path, lang), base: stripLang(pathname) };
};
