import { SITE } from '../constants/site';
import { BUSINESS_AREAS, FAQS } from './content';

// 공개(색인 대상) 페이지 메타 정보. sitemap.xml·프리렌더·클라이언트 메타 갱신에 함께 사용됩니다.
export const PUBLIC_ROUTES = [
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

export const NOT_FOUND_META = {
  path: '/404',
  title: `페이지를 찾을 수 없습니다 | ${SITE.name}`,
  description: '요청하신 페이지를 찾을 수 없습니다.',
  noindex: true,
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
  if (/^\/(login|register|admin|app)(\/|$)/.test(p)) return { ...PRIVATE_META, path: p };
  return NOT_FOUND_META;
};

const abs = (p) => `${SITE.url}${p === '/' ? '/' : p}`;

const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.legalName,
  alternateName: [SITE.name, SITE.nameEn],
  url: `${SITE.url}/`,
  logo: `${SITE.url}/icon-512.png`,
  description: SITE.description,
  email: SITE.contactEmail || undefined,
  knowsAbout: BUSINESS_AREAS.map((b) => b.en),
};

export const buildJsonLd = (meta) => {
  const graph = [
    orgLd,
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: `${SITE.name} 에이아이씨앤에스엘`,
      inLanguage: 'ko-KR',
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${abs(meta.path)}#webpage`,
      url: abs(meta.path),
      name: meta.title,
      description: meta.description,
      inLanguage: 'ko-KR',
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: { '@id': `${SITE.url}/#organization` },
    },
  ];
  if (meta.crumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: meta.crumb, item: abs(meta.path) },
      ],
    });
  }
  if (meta.path === '/faq' || meta.path === '/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${abs(meta.path)}#faq`,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  if (meta.path === '/products') {
    graph.push({
      '@type': 'ItemList',
      name: 'AICNSL 솔루션 및 연구 분야',
      itemListElement: BUSINESS_AREAS.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          name: b.name,
          alternateName: b.en,
          description: b.summary,
          url: `${SITE.url}/products#${b.id}`,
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
      `<link rel="alternate" hreflang="ko-KR" href="${url}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
      `<meta property="og:locale" content="${SITE.locale}" />`,
      `<meta property="og:title" content="${esc(meta.title)}" />`,
      `<meta property="og:description" content="${esc(meta.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${SITE.url}/og-image.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="AICNSL ${esc(SITE.tagline)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(meta.title)}" />`,
      `<meta name="twitter:description" content="${esc(meta.description)}" />`,
      `<meta name="twitter:image" content="${SITE.url}/og-image.jpg" />`,
      `<script type="application/ld+json">${buildJsonLd(meta)}</script>`,
    );
  }
  return tags.join('\n    ');
};
