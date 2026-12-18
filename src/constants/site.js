// Amplify 백엔드 배포 때 생성되는 amplify_outputs.json (없으면 빈 값).
const AMPLIFY_OUTPUTS = Object.values(import.meta.glob('../../amplify_outputs.json', { eager: true, import: 'default' }))[0];

// 사이트 공통 정보. [확인 필요] 항목은 운영 배포 전에 실제 값으로 채워야 합니다.
export const SITE = {
  url: 'https://www.aicnsl.com',
  name: 'AICNSL',
  legalName: '에이아이씨앤에스엘',
  nameEn: 'AICNSL Inc.',
  tagline: '사람의 마음과 일상을 지키는 딥테크 AI',
  description:
    '에이아이씨앤에스엘(AICNSL)은 AI 상담 지원, 돌봄 로봇, Physical AI, Edge AI·FPGA, AI 업무 자동화를 연구·개발하는 딥테크 기업입니다.',
  locale: 'ko_KR',
  // English
  taglineEn: 'Deep-tech AI that protects people’s well-being and daily lives',
  descriptionEn:
    'AICNSL (에이아이씨앤에스엘) is a Korean deep-tech company researching and developing AI counseling support, care robotics, Physical AI, Edge AI and FPGA, and AI automation.',
  localeEn: 'en_US',
  // 日本語
  taglineJa: '人の心と日常を守るディープテックAI',
  descriptionJa:
    'AICNSL（에이아이씨앤에스엘）は、AI相談支援、ケアロボット、Physical AI、Edge AI・FPGA、AI業務自動化を研究・開発する韓国のディープテック企業です。',
  localeJa: 'ja_JP',
  // 대표 문의 메일 (2026-12-12 확인)
  contactEmail: 'aicnsl@outlook.kr',
  // 문의폼 발송 주소 (Amplify 함수 + SES). 비어 있으면 문의폼은 기존처럼 메일 앱(mailto)을 엽니다.
  inquiryEndpoint: import.meta.env.VITE_INQUIRY_ENDPOINT || AMPLIFY_OUTPUTS?.custom?.inquiryUrl || '',
  // [확인 필요] 값이 비어 있으면 화면에 표시하지 않습니다.
  ceo: '',
  bizNumber: '',
  address: '',
  phone: '',
  privacyOfficer: '',
  privacyEffectiveDate: '2026-12-09',
};

export const FEATURES = {
  // 로그인·회원가입 진입점 노출 여부. false면 헤더/푸터에 노출되지 않고 /register 라우트도 닫힙니다.
  // /login, /admin, /app 은 직접 주소로만 접근 가능하며 검색엔진 색인에서 제외됩니다.
  showAuthEntry: import.meta.env.VITE_SHOW_AUTH_ENTRY === 'true',
};

export const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Solutions' },
  { to: '/faq', label: 'FAQ' },
  { to: '/inquiry', label: 'Contact' },
  { to: '/onforge', label: 'ONFORGE' },
];
