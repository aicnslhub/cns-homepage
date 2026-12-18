import logoDark from '../assets/img/logo-dark.webp';
import logoLight from '../assets/img/logo-light.webp';

import hero640 from '../assets/img/hero-counseling-640.webp';
import hero1024 from '../assets/img/hero-counseling-1024.webp';
import hero1600 from '../assets/img/hero-counseling-1600.webp';
import hero2400 from '../assets/img/hero-counseling-2400.webp';

import arch640 from '../assets/img/architecture-640.webp';
import arch1024 from '../assets/img/architecture-1024.webp';
import arch1600 from '../assets/img/architecture-1600.webp';

import care640 from '../assets/img/care-network-640.webp';
import care1024 from '../assets/img/care-network-1024.webp';
import care1600 from '../assets/img/care-network-1600.webp';

import team640 from '../assets/img/team-640.webp';
import team1024 from '../assets/img/team-1024.webp';
import team1600 from '../assets/img/team-1600.webp';

// 2026-12-14 신규 이미지 (원본: src/image/home, src/image/products)
import homeCounseling640 from '../assets/img/home-counseling-640.webp';
import homeCounseling1024 from '../assets/img/home-counseling-1024.webp';
import homeCounseling1600 from '../assets/img/home-counseling-1600.webp';
import homeCareRobot640 from '../assets/img/home-care-robot-640.webp';
import homeCareRobot1024 from '../assets/img/home-care-robot-1024.webp';
import homeCareRobot1600 from '../assets/img/home-care-robot-1600.webp';
import homePhysicalAI640 from '../assets/img/home-physical-ai-640.webp';
import homePhysicalAI1024 from '../assets/img/home-physical-ai-1024.webp';
import homePhysicalAI1600 from '../assets/img/home-physical-ai-1600.webp';
import homeEdgeAI640 from '../assets/img/home-edge-ai-640.webp';
import homeEdgeAI1024 from '../assets/img/home-edge-ai-1024.webp';
import homeEdgeAI1600 from '../assets/img/home-edge-ai-1600.webp';
import homeAutomation640 from '../assets/img/home-automation-640.webp';
import homeAutomation1024 from '../assets/img/home-automation-1024.webp';
import homeAutomation1600 from '../assets/img/home-automation-1600.webp';
import homeServiceConcept640 from '../assets/img/home-service-concept-640.webp';
import homeServiceConcept1024 from '../assets/img/home-service-concept-1024.webp';
import homeServiceConcept1600 from '../assets/img/home-service-concept-1600.webp';
import homePrivacy640 from '../assets/img/home-privacy-640.webp';
import homePrivacy1024 from '../assets/img/home-privacy-1024.webp';
import homePrivacy1600 from '../assets/img/home-privacy-1600.webp';
import productCounseling640 from '../assets/img/product-counseling-640.webp';
import productCounseling1024 from '../assets/img/product-counseling-1024.webp';
import productCounseling1600 from '../assets/img/product-counseling-1600.webp';
import productCareRobot640 from '../assets/img/product-care-robot-640.webp';
import productCareRobot1024 from '../assets/img/product-care-robot-1024.webp';
import productCareRobot1600 from '../assets/img/product-care-robot-1600.webp';
import productPhysicalAI640 from '../assets/img/product-physical-ai-640.webp';
import productPhysicalAI1024 from '../assets/img/product-physical-ai-1024.webp';
import productPhysicalAI1600 from '../assets/img/product-physical-ai-1600.webp';
import productEngine640 from '../assets/img/product-engine-640.webp';
import productEngine1024 from '../assets/img/product-engine-1024.webp';
import productEngine1600 from '../assets/img/product-engine-1600.webp';
import productEdgeAI640 from '../assets/img/product-edge-ai-640.webp';
import productEdgeAI1024 from '../assets/img/product-edge-ai-1024.webp';
import productEdgeAI1600 from '../assets/img/product-edge-ai-1600.webp';
import productAutomation640 from '../assets/img/product-automation-640.webp';
import productAutomation1024 from '../assets/img/product-automation-1024.webp';
import productAutomation1600 from '../assets/img/product-automation-1600.webp';

// 원본 PNG(src/image/*.png, 각 약 7.8MB)는 보존하고, 화면에는 WebP 다중 해상도만 사용합니다.
const set = (list, ratio) => ({
  src: list[1][0],
  srcSet: list.map(([u, w]) => `${u} ${w}w`).join(', '),
  width: list[list.length - 1][1],
  height: Math.round(list[list.length - 1][1] / ratio),
});

export const IMAGES = {
  logoBlack: logoDark,
  logoWhite: logoLight,
  hero: set([[hero640, 640], [hero1024, 1024], [hero1600, 1600], [hero2400, 2400]], 2872 / 1344),
  architecture: set([[arch640, 640], [arch1024, 1024], [arch1600, 1600]], 2816 / 1536),
  careNetwork: set([[care640, 640], [care1024, 1024], [care1600, 1600]], 2528 / 1696),
  // 홈 화면
  home: {
    counseling: set([[homeCounseling640, 640], [homeCounseling1024, 1024], [homeCounseling1600, 1600]], 2296 / 1728),
    careRobot: set([[homeCareRobot640, 640], [homeCareRobot1024, 1024], [homeCareRobot1600, 1600]], 2262 / 1728),
    physicalAI: set([[homePhysicalAI640, 640], [homePhysicalAI1024, 1024], [homePhysicalAI1600, 1600]], 2324 / 1728),
    edgeAI: set([[homeEdgeAI640, 640], [homeEdgeAI1024, 1024], [homeEdgeAI1600, 1600]], 2322 / 1728),
    automation: set([[homeAutomation640, 640], [homeAutomation1024, 1024], [homeAutomation1600, 1600]], 2338 / 1664),
    serviceConcept: set([[homeServiceConcept640, 640], [homeServiceConcept1024, 1024], [homeServiceConcept1600, 1600]], 2262 / 1728),
    privacy: set([[homePrivacy640, 640], [homePrivacy1024, 1024], [homePrivacy1600, 1600]], 2296 / 1792),
  },
  // 솔루션(Products) 화면
  products: {
    counseling: set([[productCounseling640, 640], [productCounseling1024, 1024], [productCounseling1600, 1600]], 2682 / 1536),
    careRobot: set([[productCareRobot640, 640], [productCareRobot1024, 1024], [productCareRobot1600, 1600]], 2310 / 1728),
    physicalAI: set([[productPhysicalAI640, 640], [productPhysicalAI1024, 1024], [productPhysicalAI1600, 1600]], 2304 / 1724),
    engine: set([[productEngine640, 640], [productEngine1024, 1024], [productEngine1600, 1600]], 2260 / 1728),
    edgeAI: set([[productEdgeAI640, 640], [productEdgeAI1024, 1024], [productEdgeAI1600, 1600]], 2302 / 1728),
    automation: set([[productAutomation640, 640], [productAutomation1024, 1024], [productAutomation1600, 1600]], 2304 / 1780),
  },
  team: set([[team640, 640], [team1024, 1024], [team1600, 1600]], 2660 / 1600),
};

// 사업 분야 id → 화면별 대표 이미지. 파일 번호 = 화면 위에서부터의 순서
// 홈: 01 히어로(기존), 02 상담, 03 돌봄, 04 Physical AI, 05 AI 엔진, 06 Edge AI, 07 자동화, 08 개념도, 09 개인정보
// 솔루션: 31 상담, 32 돌봄, 33 Physical AI, 34 AI 엔진, 35 Edge AI, 36 자동화
// home/05.png가 04.png와 같은 파일이라 05 자리(AI 엔진)는 새 05가 올 때까지 솔루션 34번을 씀
export const AREA_IMAGES = {
  home: {
    counseling: IMAGES.home.counseling,
    'care-robot': IMAGES.home.careRobot,
    'physical-ai': IMAGES.home.physicalAI,
    engine: IMAGES.products.engine,
    'edge-ai': IMAGES.home.edgeAI,
    automation: IMAGES.home.automation,
  },
  products: {
    counseling: IMAGES.products.counseling,
    'care-robot': IMAGES.products.careRobot,
    'physical-ai': IMAGES.products.physicalAI,
    engine: IMAGES.products.engine,
    'edge-ai': IMAGES.products.edgeAI,
    automation: IMAGES.products.automation,
  },
};

// 홈 06번(Edge AI) 이미지 전용 대체텍스트
export const HOME_ALTS = {
  'edge-ai': '텍스트·음성·표정 신호를 기기 안의 AI 칩이 바로 처리해 결과로 이어지는 온디바이스 AI 일러스트',
};

// 이미지 대체텍스트 (화면 낭독기·검색엔진용)
export const AREA_ALTS = {
  counseling: '헤드셋을 쓴 상담사가 음성·표정·대화 흐름을 함께 살피며 3단계 신호를 확인하는 일러스트',
  'care-robot': '어르신과 돌봄 로봇이 마주 앉아 대화하며 안부를 확인하는 일러스트',
  'physical-ai': '카메라로 공간을 인지한 로봇 팔이 물체를 안전하게 집어 옮기는 일러스트',
  engine: '텍스트·음성·표정 신호가 하나의 AI 엔진으로 모여 분석 결과로 이어지는 일러스트',
  'edge-ai': '마이크와 카메라 신호를 기기 안의 AI 칩이 처리해 키오스크·로봇·카메라로 전달하는 일러스트',
  automation: '상담 기록과 문서가 자동화 과정을 거쳐 정리된 보고서와 파일로 만들어지는 일러스트',
};

export const AREA_ALTS_EN = {
  counseling: 'Illustration of a counselor with a headset reviewing voice, facial expression and conversation flow with three-level signals',
  'care-robot': 'Illustration of an older adult talking with a care robot during a check-in',
  'physical-ai': 'Illustration of a robot arm that senses the space with a camera and safely moves an object',
  engine: 'Illustration of text, voice and facial signals combining in one AI engine to produce analysis results',
  'edge-ai': 'Illustration of an on-device AI chip processing microphone and camera signals for kiosks, robots and cameras',
  automation: 'Illustration of session notes and documents turned into organized reports and files through automation',
};

export const HOME_ALTS_EN = {
  'edge-ai': 'Illustration of an on-device AI chip that processes text, voice and facial signals directly',
};

export const AREA_ALTS_JA = {
  counseling: 'ヘッドセットを着けた相談員が、声・表情・会話の流れをあわせて確認し、3段階のシグナルを見ているイラスト',
  'care-robot': '高齢の方とケアロボットが向かい合って会話し、見守りを行っているイラスト',
  'physical-ai': 'カメラで空間を認識したロボットアームが、物体を安全に持ち上げて運ぶイラスト',
  engine: 'テキスト・音声・表情の信号が一つのAIエンジンに集まり、分析結果につながるイラスト',
  'edge-ai': 'マイクとカメラの信号を端末内のAIチップが処理し、キオスク・ロボット・カメラへ送るイラスト',
  automation: '相談記録や書類が自動化の流れを経て、整理された報告書やファイルになるイラスト',
};

export const HOME_ALTS_JA = {
  'edge-ai': 'テキスト・音声・表情の信号を端末内のAIチップがそのまま処理するオンデバイスAIのイラスト',
};
