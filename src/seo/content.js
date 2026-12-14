// 화면과 구조화 데이터(JSON-LD), llms.txt가 같은 내용을 쓰도록 한 곳에 모아 둡니다.
export const BUSINESS_AREAS = [
  {
    id: 'counseling',
    name: 'AI 상담 지원',
    en: 'AI Counseling Support',
    summary:
      '상담 현장에서 대화의 흐름과 음성·표정의 변화를 함께 살펴, 상담사가 놓치기 쉬운 변화를 알려 주는 상담 보조 AI입니다.',
    points: [
      '내담자 개인의 평소 상태(기준선)와 비교해 달라진 점을 알려 줍니다.',
      '정상·주의·관심 필요의 3단계 신호로 상담사와 기관의 확인을 돕습니다.',
      '상담 기록 요약 초안을 만들어 행정 부담을 줄입니다.',
    ],
    note: '의료적 진단이나 치료를 대신하지 않으며, 최종 판단은 전문 상담 인력이 합니다.',
  },
  {
    id: 'care-robot',
    name: '돌봄 로봇',
    en: 'Care Robotics',
    summary:
      '홀로 지내는 어르신과 돌봄이 필요한 분들의 일상 대화와 안부 확인을 돕고, 필요할 때 보호자와 기관을 연결하는 돌봄 로봇을 연구합니다.',
    points: ['일상 대화와 정서적 교감', '안부 확인과 생활 리듬 기록', '보호자·기관 연계 알림'],
  },
  {
    id: 'physical-ai',
    name: 'Physical AI',
    en: 'Physical AI',
    summary:
      '로봇과 센서가 실제 공간을 이해하고 안전하게 움직이도록, 인지·판단·행동을 잇는 Physical AI 기술을 개발합니다.',
    points: ['멀티 센서 기반 공간·상황 인지', '사람과 함께 일하는 안전한 동작 계획', '현장 데이터 기반 지속 개선'],
  },
  {
    id: 'engine',
    name: 'CNSL AI Engine',
    en: 'CNSL AI Engine',
    summary:
      '텍스트·음성·영상 신호를 함께 해석하는 AICNSL의 자체 AI 엔진으로, 상담 지원과 돌봄 로봇 등 여러 서비스의 공통 기반이 됩니다.',
    points: ['멀티모달 신호 통합 해석', '개인별 기준선 비교 분석', '서비스별 맞춤 적용'],
  },
  {
    id: 'edge-ai',
    name: 'Edge AI · FPGA',
    en: 'Edge AI & FPGA',
    summary:
      '민감한 데이터를 기기 안에서 처리하는 온디바이스 AI와, 저전력·저지연 FPGA 가속 기술을 연구합니다.',
    points: ['원본 음성·영상의 단말 내 처리 설계', '저전력·저지연 추론 가속', '키오스크·로봇 등 임베디드 기기 적용'],
  },
  {
    id: 'automation',
    name: 'AI 업무 자동화',
    en: 'AI Automation',
    summary:
      '상담 기록 정리, 보고서 초안 작성 등 반복되는 기관 업무를 AI로 자동화해 사람이 사람에게 집중할 수 있도록 돕습니다.',
    points: ['상담·면담 기록 요약 초안', '보고서·문서 작성 보조', '기관 업무 흐름 맞춤 자동화'],
  },
];

export const FAQS = [
  {
    q: '에이아이씨앤에스엘(AICNSL)은 어떤 회사인가요?',
    a: 'AICNSL은 AI 상담 지원, 돌봄 로봇, Physical AI, Edge AI·FPGA, AI 업무 자동화를 연구·개발하는 딥테크 기업입니다. 사람의 마음과 일상을 지키는 기술을 목표로 합니다.',
  },
  {
    q: 'AI 상담 지원 솔루션은 무엇을 하나요?',
    a: '상담 중 대화의 흐름, 음성, 표정의 변화를 함께 살펴 내담자의 평소 상태와 달라진 점을 상담사에게 알려 주는 상담 보조 도구입니다. 상담 기록 요약 초안 작성도 돕습니다.',
  },
  {
    q: 'AI가 우울증 같은 질환을 진단하나요?',
    a: '아니요. AICNSL의 솔루션은 의료적 진단이나 치료를 하지 않습니다. 상담사와 기관이 변화를 더 빨리 알아차릴 수 있도록 돕는 보조 도구이며, 최종 판단은 전문 인력이 합니다.',
  },
  {
    q: '음성이나 영상 같은 민감한 정보는 어떻게 다루나요?',
    a: '원본 음성·영상은 가능한 한 기기 안에서 처리하고, 분석에 필요한 비식별 특징값 위주로 전송하도록 설계하고 있습니다. 구체적인 처리 방식은 도입 기관의 보안 요건에 맞춰 협의합니다.',
  },
  {
    q: '어떤 기관이 도입할 수 있나요?',
    a: '지자체, 복지·상담 기관, 돌봄 서비스 기관, 연구기관 등과 도입, 실증(PoC), 공동 연구를 협의할 수 있습니다. 도입 문의 페이지로 연락해 주시면 담당자가 회신드립니다.',
  },
  {
    q: '돌봄 로봇과 Physical AI는 지금 이용할 수 있나요?',
    a: '돌봄 로봇과 Physical AI는 연구개발 단계의 사업 분야입니다. 공동 연구나 실증 협력은 문의해 주시면 함께 검토합니다.',
  },
  {
    q: '도입 문의는 어떻게 하나요?',
    a: '홈페이지의 도입 문의 페이지에서 기관명, 담당자, 연락처와 문의 내용을 작성해 보내 주시면 됩니다. 이메일로 직접 문의하실 수도 있습니다.',
  },
];

// ── English ──────────────────────────────────────────────
// 같은 id·순서를 유지합니다. 과장(진단·효능) 표현과 내부 엔진 기술명은 쓰지 않습니다.
export const BUSINESS_AREAS_EN = [
  {
    id: 'counseling',
    name: 'AI Counseling Support',
    en: 'Flagship Solution',
    summary:
      'A counseling-assist AI that looks at conversation flow, voice and facial expression together, and points out changes counselors might otherwise miss.',
    points: [
      'Compares each client with their own usual state (personal baseline), not with an average.',
      'Flags changes in three levels (normal, caution, needs attention) for counselors and institutions to review.',
      'Drafts session summaries to reduce paperwork.',
    ],
    note: 'It does not diagnose or treat any condition. Final decisions are always made by qualified professionals.',
  },
  {
    id: 'care-robot',
    name: 'Care Robotics',
    en: 'Research & Development',
    summary:
      'We are researching care robots that support everyday conversation and check-ins for older adults living alone and others who need care, and connect them with family or care providers when needed.',
    points: ['Everyday conversation and emotional engagement', 'Check-ins and daily routine logs', 'Alerts to family and care providers'],
  },
  {
    id: 'physical-ai',
    name: 'Physical AI',
    en: 'Research & Development',
    summary:
      'We develop Physical AI that links perception, decision and action, so robots and sensors can understand real spaces and move safely.',
    points: ['Multi-sensor spatial and situational awareness', 'Safe motion planning for working alongside people', 'Continuous improvement from field data'],
  },
  {
    id: 'engine',
    name: 'CNSL AI Engine',
    en: 'Core Technology',
    summary:
      'Our in-house AI engine interprets text, voice and visual signals together. It is the shared foundation for counseling support, care robots and our other services.',
    points: ['Integrated multimodal interpretation', 'Comparison against personal baselines', 'Tailored to each service'],
  },
  {
    id: 'edge-ai',
    name: 'Edge AI & FPGA',
    en: 'Core Technology',
    summary:
      'We research on-device AI that processes sensitive data inside the device, and low-power, low-latency FPGA acceleration.',
    points: ['On-device processing of raw voice and video', 'Low-power, low-latency inference acceleration', 'For embedded devices such as kiosks and robots'],
  },
  {
    id: 'automation',
    name: 'AI Automation',
    en: 'Solution',
    summary:
      'We automate repetitive institutional work, such as organizing session notes and drafting reports, so people can focus on people.',
    points: ['Draft summaries of counseling and interview notes', 'Report and document drafting support', 'Automation fitted to each workflow'],
  },
];

export const FAQS_EN = [
  {
    q: 'What does AICNSL do?',
    a: 'AICNSL is a deep-tech company that researches and develops AI counseling support, care robotics, Physical AI, Edge AI and FPGA, and AI automation. Our goal is technology that protects people’s well-being and daily lives.',
  },
  {
    q: 'What does the AI counseling support solution do?',
    a: 'It is a counseling-assist tool. It looks at conversation flow, voice and facial expression during a session, and tells the counselor how the client differs from their usual state. It also helps draft session summaries.',
  },
  {
    q: 'Does the AI diagnose conditions such as depression?',
    a: 'No. Our solutions do not diagnose or treat any condition. They help counselors and institutions notice changes earlier, and final decisions are always made by qualified professionals.',
  },
  {
    q: 'How is sensitive data such as voice and video handled?',
    a: 'Our design processes raw voice and video inside the device wherever possible and transmits mainly de-identified features needed for analysis. Specific handling is agreed with each institution according to its security requirements.',
  },
  {
    q: 'Who can adopt it?',
    a: 'We work with local governments, welfare and counseling centers, care providers and research institutes on adoption, pilots (PoC) and joint research. Please reach out through the Contact page.',
  },
  {
    q: 'Are the care robots and Physical AI available now?',
    a: 'Care robotics and Physical AI are in the research and development stage. We are happy to discuss joint research or pilot partnerships.',
  },
  {
    q: 'How do I get in touch?',
    a: 'Fill in the form on the Contact page with your organization, name, contact details and message, or email us directly.',
  },
];

// ── 日本語 ──────────────────────────────────────────────
// en 필드는 일본어판에서도 분류 라벨(eyebrow)로 쓰입니다.
export const BUSINESS_AREAS_JA = [
  {
    id: 'counseling',
    name: 'AI相談支援',
    en: 'Flagship Solution',
    summary:
      '相談の現場で、会話の流れや声・表情の変化をあわせて捉え、相談員が見落としがちな変化を知らせる相談補助AIです。',
    points: [
      '平均ではなく、相談者ご本人の普段の状態（個人ベースライン）と比べて変化をお知らせします。',
      '「正常・注意・要確認」の3段階のシグナルで、相談員と機関による確認をサポートします。',
      '相談記録の要約案を作成し、事務負担を軽減します。',
    ],
    note: '医療的な診断や治療を行うものではありません。最終的な判断は専門スタッフが行います。',
  },
  {
    id: 'care-robot',
    name: 'ケアロボット',
    en: 'Research & Development',
    summary:
      '一人暮らしの高齢者やケアが必要な方の日常会話や見守りを支え、必要に応じてご家族や支援機関につなぐケアロボットを研究しています。',
    points: ['日常会話と心のふれあい', '見守りと生活リズムの記録', 'ご家族・支援機関への通知'],
  },
  {
    id: 'physical-ai',
    name: 'Physical AI',
    en: 'Research & Development',
    summary:
      'ロボットやセンサーが現実の空間を理解し安全に動けるよう、認識・判断・行動をつなぐPhysical AI技術を開発しています。',
    points: ['マルチセンサーによる空間・状況の認識', '人と協働するための安全な動作計画', '現場データにもとづく継続的な改善'],
  },
  {
    id: 'engine',
    name: 'CNSL AI Engine',
    en: 'Core Technology',
    summary:
      'テキスト・音声・映像の信号をあわせて解釈するAICNSL独自のAIエンジンです。相談支援やケアロボットなど各サービスの共通基盤となります。',
    points: ['マルチモーダル信号の統合的な解釈', '個人ベースラインとの比較分析', 'サービスごとの最適化'],
  },
  {
    id: 'edge-ai',
    name: 'Edge AI・FPGA',
    en: 'Core Technology',
    summary:
      '機密性の高いデータを端末内で処理するオンデバイスAIと、低消費電力・低遅延のFPGAアクセラレーション技術を研究しています。',
    points: ['音声・映像の原データを端末内で処理する設計', '低消費電力・低遅延の推論高速化', 'キオスクやロボットなど組み込み機器への適用'],
  },
  {
    id: 'automation',
    name: 'AI業務自動化',
    en: 'Solution',
    summary:
      '相談記録の整理や報告書の下書きなど、繰り返し発生する機関の業務をAIで自動化し、人が人に向き合える時間をつくります。',
    points: ['相談・面談記録の要約案作成', '報告書・文書作成の補助', '業務フローに合わせた自動化'],
  },
];

export const FAQS_JA = [
  {
    q: 'AICNSL（エーアイシーエヌエスエル）はどのような会社ですか？',
    a: 'AICNSLは、AI相談支援、ケアロボット、Physical AI、Edge AI・FPGA、AI業務自動化を研究・開発する韓国のディープテック企業です。人の心と日常を守る技術を目指しています。',
  },
  {
    q: 'AI相談支援ソリューションでは何ができますか？',
    a: '相談中の会話の流れ、声、表情の変化をあわせて捉え、相談者の普段の状態との違いを相談員にお知らせする相談補助ツールです。相談記録の要約案の作成もサポートします。',
  },
  {
    q: 'AIがうつ病などを診断するのですか？',
    a: 'いいえ。AICNSLのソリューションは医療的な診断や治療を行いません。相談員や機関が変化に早く気づけるよう支援する補助ツールであり、最終的な判断は専門スタッフが行います。',
  },
  {
    q: '音声や映像などの機微な情報はどのように扱われますか？',
    a: '音声・映像の原データは可能な限り端末内で処理し、分析に必要な匿名化された特徴量を中心に扱う設計としています。具体的な取り扱いは、導入機関のセキュリティ要件に合わせて協議します。',
  },
  {
    q: 'どのような機関が導入できますか？',
    a: '自治体、福祉・相談機関、介護・ケア事業者、研究機関などと、導入、実証（PoC）、共同研究についてご相談いただけます。お問い合わせページからご連絡ください。',
  },
  {
    q: 'ケアロボットやPhysical AIは今すぐ利用できますか？',
    a: 'ケアロボットとPhysical AIは研究開発段階の事業分野です。共同研究や実証での協力については、お気軽にご相談ください。',
  },
  {
    q: '問い合わせはどのようにすればよいですか？',
    a: 'お問い合わせページのフォームに、機関名、ご担当者名、連絡先、お問い合わせ内容をご記入のうえ送信してください。メールで直接ご連絡いただくこともできます。',
  },
];

const CONTENT = {
  ko: { areas: BUSINESS_AREAS, faqs: FAQS },
  en: { areas: BUSINESS_AREAS_EN, faqs: FAQS_EN },
  ja: { areas: BUSINESS_AREAS_JA, faqs: FAQS_JA },
};

export const contentFor = (lang) => CONTENT[lang] ?? CONTENT.ko;
