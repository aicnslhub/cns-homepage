import { useLocation } from 'react-router-dom';

// 공개 페이지 언어: /en → 영어, /ja → 일본어, 그 외 → 한국어
export const LANGS = ['ko', 'en', 'ja'];
const PREFIXED = ['en', 'ja'];

export const getLang = (pathname = '') => {
  for (const l of PREFIXED) if (pathname === `/${l}` || pathname.startsWith(`/${l}/`)) return l;
  return 'ko';
};

// 언어 접두어를 뗀 기본 경로 (/en/about → /about, /ja → /)
export const stripLang = (pathname = '/') => {
  const lang = getLang(pathname);
  if (lang === 'ko') return pathname;
  const rest = pathname.slice(lang.length + 1);
  return rest === '' || rest === '/' ? '/' : rest;
};

// 기본 경로를 해당 언어 주소로 (/about → /en/about, / → /ja)
export const localize = (path, lang) => {
  if (lang === 'ko') return path;
  if (path === '/' || path === '') return `/${lang}`;
  return `/${lang}${path}`;
};

// 세 언어 중 하나를 고르는 도우미: pick(lang, { ko, en, ja })
export const pick = (lang, obj) => obj[lang] ?? obj.ko;

export const useLang = () => {
  const { pathname } = useLocation();
  const lang = getLang(pathname);
  return { lang, L: (path) => localize(path, lang), base: stripLang(pathname) };
};
