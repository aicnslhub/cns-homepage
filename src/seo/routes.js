import { SITE } from '../constants/site';
import { BUSINESS_AREAS, FAQS, contentFor } from './content';
import { getLang, localize, stripLang } from '../i18n';

// 공개(색인 대상) 페이지 메타 정보. sitemap.xml·프리렌더·클라이언트 메타 갱신에 함께 사용됩니다.
const KO_ROUTES = [
  {
    path: '/',
    title: `${SITE.name} 에이아이씨앤에스엘 | ${SITE.tagline}`,
    description: SITE.description,
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/about',
    title: `회사소개 | ${SITE.name} 에이아이씨앤에스엘`,
    description:
      'AICNSL의 미션과 기술 원칙, 사업 분야를 소개합니다. 판단하는 AI가 아니라 사람을 돕고 지키는 AI를 만듭니다.',
    priority: '0.8',
    changefreq: 'monthly',
    crumb: '회사소개',
  },
  {
    path: '/products',
    title: `솔루션 | AI 상담 지원·돌봄 로봇·Physical AI·Edge AI | ${SITE.name}`,
    description:
      'AI 상담 지원, 돌봄 로봇, Physical AI, CNSL AI Engine, Edge AI·FPGA, AI 업무 자동화 등 AICNSL의 솔루션과 연구 분야를 소개합니다.',
    priority: '0.9',
    changefreq: 'monthly',
    crumb: '솔루션',
  },
  {
    path: '/faq',
    title: `자주 묻는 질문 | ${SITE.name} 에이아이씨앤에스엘`,
    description: 'AICNSL의 회사, AI 상담 지원 솔루션, 개인정보 처리, 도입 방법에 대해 자주 묻는 질문과 답변입니다.',
    priority: '0.7',
    changefreq: 'monthly',
    crumb: '자주 묻는 질문',
  },
  {
    // 협력사 소개 페이지: AICNSL의 SEO·GEO가 흐려지지 않도록 색인·sitemap·llms.txt에서 제외 (링크는 따라가도록 follow)
    path: '/onforge',
    title: `협력사 소개: ONFORGE | ${SITE.name} 에이아이씨앤에스엘`,
    description:
      '에이아이씨앤에스엘(AICNSL)과 함께하는 사업·플랫폼 협력사 ONFORGE를 소개합니다. AICNSL은 AI 기술 연구개발을 맡습니다.',
    noindex: true,
    robots: 'noindex, follow',
    crumb: '협력사 ONFORGE',
  },
  {
    path: '/inquiry',
    title: `도입 문의 | ${SITE.name} 에이아이씨앤에스엘`,
    description: '기관 도입, 실증(PoC), 공동 연구, 기술 제휴를 문의해 주세요. 담당자가 확인 후 회신드립니다.',
    priority: '0.8',
    changefreq: 'yearly',
    crumb: '도입 문의',
  },
  {
    path: '/privacy',
    title: `개인정보처리방침 | ${SITE.name}`,
    description: '에이아이씨앤에스엘(AICNSL) 홈페이지의 개인정보처리방침입니다.',
    priority: '0.3',
    changefreq: 'yearly',
    crumb: '개인정보처리방침',
  },
];

// 영어 페이지 (/en/...). SEO 주체는 항상 AICNSL(에이아이씨앤에스엘)입니다.
const EN_ROUTES = [
  {
    path: '/en',
    title: `${SITE.name} (에이아이씨앤에스엘) | Deep-tech AI for people’s well-being`,
    description: SITE.descriptionEn,
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    path: '/en/about',
    title: `About | ${SITE.name}`,
    description:
      'AICNSL’s mission, principles and business areas. We build AI that helps and protects people, not AI that judges them.',
    priority: '0.6',
    changefreq: 'monthly',
    crumb: 'About',
  },
  {
    path: '/en/products',
    title: `Solutions | AI Counseling Support, Care Robotics, Physical AI, Edge AI | ${SITE.name}`,
    description:
      'AICNSL’s solutions and research areas: AI counseling support, care robotics, Physical AI, the CNSL AI Engine, Edge AI & FPGA, and AI automation.',
    priority: '0.7',
    changefreq: 'monthly',
    crumb: 'Solutions',
  },
  {
    path: '/en/faq',
    title: `FAQ | ${SITE.name}`,
    description: 'Frequently asked questions about AICNSL, its AI counseling support solution, data handling and how to get started.',
    priority: '0.5',
    changefreq: 'monthly',
    crumb: 'FAQ',
  },
  {
    path: '/en/inquiry',
    title: `Contact | ${SITE.name}`,
    description: 'Contact AICNSL about adoption, pilots (PoC), joint research or technology partnerships.',
    priority: '0.6',
    changefreq: 'yearly',
    crumb: 'Contact',
  },
  {
    path: '/en/privacy',
    title: `Privacy Policy (English summary) | ${SITE.name}`,
    description: 'English summary of the AICNSL website privacy policy. The Korean version is official.',
    priority: '0.2',
    changefreq: 'yearly',
    crumb: 'Privacy Policy',
  },
  {
    // 협력사 소개: 색인·sitemap·llms.txt 제외
    path: '/en/onforge',
    title: `Partner: ONFORGE | ${SITE.name}`,
    description: 'An introduction to ONFORGE, AICNSL’s business and platform partner. AICNSL leads AI technology R&D.',
    noindex: true,
    robots: 'noindex, follow',
    crumb: 'Partner ONFORGE',
  },
];

// 일본어 페이지 (/ja/...). SEO 주체는 항상 AICNSL(에이아이씨앤에스엘)입니다.
const JA_ROUTES = [
  {
    path: '/ja',
    title: `${SITE.name}（에이아이씨앤에스엘）| 人の心と日常を守るディープテックAI`,
    description: SITE.descriptionJa,
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    path: '/ja/about',
    title: `会社概要 | ${SITE.name}`,
    description: 'AICNSLのミッション、技術の原則、事業分野をご紹介します。人を判断するAIではなく、人を支え、守るAIをつくります。',
    priority: '0.6',
    changefreq: 'monthly',
    crumb: '会社概要',
  },
  {
    path: '/ja/products',
    title: `ソリューション | AI相談支援・ケアロボット・Physical AI・Edge AI | ${SITE.name}`,
    description:
      'AI相談支援、ケアロボット、Physical AI、CNSL AI Engine、Edge AI・FPGA、AI業務自動化など、AICNSLのソリューションと研究分野をご紹介します。',
    priority: '0.7',
    changefreq: 'monthly',
    crumb: 'ソリューション',
  },
  {
    path: '/ja/faq',
    title: `よくあるご質問 | ${SITE.name}`,
    description: 'AICNSLの会社概要、AI相談支援ソリューション、個人情報の取り扱い、導入方法についてのよくあるご質問と回答です。',
    priority: '0.5',
    changefreq: 'monthly',
    crumb: 'よくあるご質問',
  },
  {
    path: '/ja/inquiry',
    title: `お問い合わせ | ${SITE.name}`,
    description: '機関での導入、実証（PoC）、共同研究、技術提携について、AICNSLへお気軽にお問い合わせください。',
    priority: '0.6',
    changefreq: 'yearly',
    crumb: 'お問い合わせ',
  },
  {
    path: '/ja/privacy',
    title: `個人情報処理方針（日本語要約） | ${SITE.name}`,
    description: 'AICNSL Webサイトの個人情報処理方針の日本語要約です。正式な内容は韓国語版です。',
    priority: '0.2',
    changefreq: 'yearly',
    crumb: '個人情報処理方針',
  },
  {
    // 협력사 소개: 색인·sitemap·llms.txt 제외
    path: '/ja/onforge',
    title: `協力会社：ONFORGE | ${SITE.name}`,
    description: 'AICNSLの事業・プラットフォーム分野の協力会社 ONFORGE をご紹介します。AICNSLはAI技術の研究開発を担います。',
    noindex: true,
    robots: 'noindex, follow',
    crumb: '協力会社 ONFORGE',
  },
];

const withLang = (list, lang) => list.map((r) => ({ ...r, lang }));
export const PUBLIC_ROUTES = [...withLang(KO_ROUTES, 'ko'), ...withLang(EN_ROUTES, 'en'), ...withLang(JA_ROUTES, 'ja')];

export const NOT_FOUND_META = {
  path: '/404',
  title: `페이지를 찾을 수 없습니다 | ${SITE.name}`,
  description: '요청하신 페이지를 찾을 수 없습니다.',
  noindex: true,
  lang: 'ko',
};

const NOT_FOUND_META_EN = {
  path: '/en/404',
  title: `Page not found | ${SITE.name}`,
  description: 'The page you requested could not be found.',
  noindex: true,
  lang: 'en',
};

const NOT_FOUND_META_JA = {
  path: '/ja/404',
  title: `ページが見つかりません | ${SITE.name}`,
  description: 'お探しのページが見つかりませんでした。',
  noindex: true,
  lang: 'ja',
};

// 로그인·관리자 등 비공개 화면은 색인 제외
export const PRIVATE_META = {
  title: `${SITE.name}`,
  description: SITE.description,
  noindex: true,
};

const normalize = (p) => (p === '/home' ? '/' : p.replace(/\/+$/, '') || '/');

export const getRouteMeta = (pathname) => {
  const p = normalize(pathname);
  const found = PUBLIC_ROUTES.find((r) => r.path === p);
  if (found) return found;
  if (/^\/(login|register|admin|app)(\/|$)/.test(p)) return { ...PRIVATE_META, path: p, lang: 'ko' };
  const l = getLang(p);
  return l === 'en' ? NOT_FOUND_META_EN : l === 'ja' ? NOT_FOUND_META_JA : NOT_FOUND_META;
};

const abs = (p) => `${SITE.url}${p === '/' ? '/' : p}`;

// 같은 페이지의 한국어·영어·일본어 주소 (공개 색인 대상인 언어만 hreflang 연결)
const indexable = (p) => PUBLIC_ROUTES.some((r) => r.path === p && !r.noindex);
const alternatesOf = (meta) => {
  const base = stripLang(meta.path);
  const out = {};
  for (const l of ['ko', 'en', 'ja']) {
    const p = localize(base, l);
    if (indexable(p)) out[l] = abs(p);
  }
  return Object.keys(out).length > 1 ? out : null;
};

const LOCALE = { ko: SITE.locale, en: SITE.localeEn, ja: SITE.localeJa };
const TAGLINE = { ko: SITE.tagline, en: SITE.taglineEn, ja: SITE.taglineJa };
const IN_LANGUAGE = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP' };

const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.legalName,
  alternateName: [SITE.name, SITE.nameEn],
  url: `${SITE.url}/`,
  logo: `${SITE.url}/icon-512.png`,
  description: SITE.description,
  disambiguatingDescription: SITE.descriptionEn,
  email: SITE.contactEmail || undefined,
  knowsAbout: BUSINESS_AREAS.map((b) => b.en),
};

export const buildJsonLd = (meta) => {
  const lang = meta.lang || 'ko';
  const { areas, faqs } = lang === 'ko' ? { areas: BUSINESS_AREAS, faqs: FAQS } : contentFor(lang);
  const inLanguage = IN_LANGUAGE[lang];
  const graph = [
    orgLd,
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: `${SITE.name} 에이아이씨앤에스엘`,
      inLanguage: ['ko-KR', 'en-US', 'ja-JP'],
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${abs(meta.path)}#webpage`,
      url: abs(meta.path),
      name: meta.title,
      description: meta.description,
      inLanguage,
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: { '@id': `${SITE.url}/#organization` },
    },
  ];
  if (meta.crumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: { ko: '홈', en: 'Home', ja: 'ホーム' }[lang], item: abs(localize('/', lang)) },
        { '@type': 'ListItem', position: 2, name: meta.crumb, item: abs(meta.path) },
      ],
    });
  }
  const base = stripLang(meta.path);
  if (base === '/faq' || base === '/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${abs(meta.path)}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  if (base === '/products') {
    graph.push({
      '@type': 'ItemList',
      name: { ko: 'AICNSL 솔루션 및 연구 분야', en: 'AICNSL solutions and research areas', ja: 'AICNSLのソリューションと研究分野' }[lang],
      itemListElement: areas.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          name: b.name,
          alternateName: lang === 'ko' ? b.en : undefined,
          description: b.summary,
          url: `${abs(meta.path)}#${b.id}`,
          provider: { '@id': `${SITE.url}/#organization` },
        },
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// 프리렌더 시 <head>에 들어갈 태그 문자열
export const buildHeadTags = (meta) => {
  const url = abs(meta.path);
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="${meta.robots || (meta.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')}" />`,
  ];
  if (!meta.noindex) {
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      ...(() => {
        const alt = alternatesOf(meta);
        if (!alt) return [`<link rel="alternate" hreflang="${meta.lang || 'ko'}" href="${url}" />`];
        return [
          ...Object.entries(alt).map(([l, href]) => `<link rel="alternate" hreflang="${l}" href="${href}" />`),
          `<link rel="alternate" hreflang="x-default" href="${alt.ko || url}" />`,
        ];
      })(),
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
      `<meta property="og:locale" content="${LOCALE[meta.lang || 'ko']}" />`,
      ...Object.entries(LOCALE)
        .filter(([l]) => l !== (meta.lang || 'ko'))
        .map(([, loc]) => `<meta property="og:locale:alternate" content="${loc}" />`),
      `<meta property="og:title" content="${esc(meta.title)}" />`,
      `<meta property="og:description" content="${esc(meta.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${SITE.url}/og-image.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="AICNSL ${esc(TAGLINE[meta.lang || 'ko'])}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(meta.title)}" />`,
      `<meta name="twitter:description" content="${esc(meta.description)}" />`,
      `<meta name="twitter:image" content="${SITE.url}/og-image.jpg" />`,
      `<script type="application/ld+json">${buildJsonLd(meta)}</script>`,
    );
  }
  return tags.join('\n    ');
};
