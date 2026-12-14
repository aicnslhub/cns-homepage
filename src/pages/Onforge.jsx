import { Card, Eyebrow, Lead, Notice, SectionTitle } from '../components/ui';
import { useLang } from '../i18n';

// ONFORGE 소개 페이지. 내용은 onforge.co.kr 공개 소개 문구를 바탕으로 요약했습니다.
const ONFORGE_URL = 'https://www.onforge.co.kr/';

const COPY = {
  ko: {
    title: (
      <>
        사업을 설계하고,
        <br />
        <span className="text-blue-600">기술로 구현합니다</span>
      </>
    ),
    lead: '온포지(ONFORGE)는 기업의 사업전략과 기술 실행을 연결하는 비즈니스 파트너입니다. 시장의 기회를 발견하고, 지속 가능한 서비스와 사업으로 발전시킬 수 있도록 기획과 개발을 함께 수행합니다.',
    visit: 'ONFORGE 홈페이지 바로가기',
    newWin: '(새 창)',
    roleTitle: '기술은 AICNSL이, 사업과 플랫폼은 ONFORGE가',
    aicnsl: 'AI 상담 지원, 돌봄 로봇, Physical AI, CNSL AI Engine, Edge AI·FPGA 등 기술 연구개발을 맡습니다.',
    onforge: '사업전략, 기술사업화, 디지털 플랫폼과 온라인 비즈니스 등 기술이 사업으로 이어지는 과정을 기획하고 구축합니다.',
    areasTitle: 'ONFORGE의 일곱 가지 사업 영역',
    areasLead: '전략, 연구개발, 기술사업화부터 디지털 플랫폼과 온라인 비즈니스까지 사업 목표에 필요한 역량을 연결합니다.',
    areas: [
      ['Business Strategy', '기업 경영·사업전략', '시장과 기업의 역량을 함께 분석해 사업 방향과 실행 우선순위를 설계합니다.'],
      ['R&D & Commercialization', '국가 R&D·기술사업화', '기업의 기술 역량과 사업 목표에 맞는 연구개발 및 사업화 전략을 기획합니다.'],
      ['Partnership & Consortium', '컨소시엄·기업협력', '기업·연구기관·현장 수요처의 역량을 연결하고 공동사업의 수행 구조를 설계합니다.'],
      ['Digital Platform Engineering', '디지털 플랫폼 개발', '사용자 경험, 서비스 정책, 데이터와 운영 구조를 연결해 디지털 플랫폼을 개발합니다.'],
      ['Web & Commerce', '웹·커머스 구축', '기업의 신뢰와 제품 경쟁력을 전달하는 디지털 채널을 기획하고 구축합니다.'],
      ['Brand & Growth', '브랜딩·마케팅 전략', '기업과 제품의 가치를 고객의 언어로 전달하고 시장 접근 전략을 설계합니다.'],
      ['Technology Business', 'AI·Edge·로보틱스 사업화', 'AI, 엣지 컴퓨팅, 로보틱스 기술의 산업 적용과 기술제품의 시장 진입을 기획합니다.'],
    ],
    howTitle: '기획에서 실행까지, 하나의 흐름으로',
    howLead: '진단과 기획에 그치지 않고 기술적 실현 가능성, 운영 방식, 사업화 조건을 함께 검토합니다.',
    steps: [['Discover', '현황 진단'], ['Design', '전략 설계'], ['Build', '개발·검증'], ['Grow', '사업화·개선']],
    notice: 'ONFORGE의 서비스와 상담은 ONFORGE 홈페이지(onforge.co.kr)에서 안내합니다. 이 페이지의 내용은 소개를 위한 요약입니다.',
    ctaTitle: '기업의 다음 가능성을 함께 설계합니다',
    ctaDesc: '사업 방향, 기술 과제, 새로운 플랫폼에 대한 상담은 ONFORGE에서 받으실 수 있습니다.',
  },
  en: {
    title: (
      <>
        Designing the business,
        <br />
        <span className="text-blue-600">building it with technology</span>
      </>
    ),
    lead: 'ONFORGE is a business partner that connects corporate strategy with technical execution. It helps companies find market opportunities and turn them into sustainable services and businesses, handling planning and development together.',
    visit: 'Visit the ONFORGE website',
    newWin: '(opens in a new window)',
    roleTitle: 'AICNSL builds the technology. ONFORGE builds the business and platforms.',
    aicnsl: 'Leads technology R&D, including AI counseling support, care robotics, Physical AI, the CNSL AI Engine, and Edge AI & FPGA.',
    onforge: 'Plans and builds the path from technology to business, including strategy, commercialization, digital platforms and online business.',
    areasTitle: 'ONFORGE’s seven business areas',
    areasLead: 'From strategy, R&D and commercialization to digital platforms and online business, ONFORGE brings together the capabilities each goal needs.',
    areas: [
      ['Business Strategy', 'Management & business strategy', 'Analyzes the market and the company’s capabilities to set direction and execution priorities.'],
      ['R&D & Commercialization', 'National R&D & commercialization', 'Plans R&D and commercialization strategies that fit the company’s technology and goals.'],
      ['Partnership & Consortium', 'Consortia & partnerships', 'Connects companies, research institutes and field partners, and designs how joint projects are run.'],
      ['Digital Platform Engineering', 'Digital platform development', 'Develops digital platforms that connect user experience, service policy, data and operations.'],
      ['Web & Commerce', 'Web & commerce', 'Plans and builds digital channels that convey a company’s credibility and product strengths.'],
      ['Brand & Growth', 'Branding & marketing strategy', 'Communicates company and product value in customers’ language and designs go-to-market strategies.'],
      ['Technology Business', 'AI, edge & robotics commercialization', 'Plans industrial applications of AI, edge computing and robotics, and market entry for technology products.'],
    ],
    howTitle: 'From planning to execution, in one flow',
    howLead: 'Beyond assessment and planning, ONFORGE reviews technical feasibility, operations and commercialization conditions together.',
    steps: [['Discover', 'Assess the current state'], ['Design', 'Design the strategy'], ['Build', 'Develop and validate'], ['Grow', 'Commercialize and improve']],
    notice: 'ONFORGE’s services and consultations are provided through the ONFORGE website (onforge.co.kr). This page is a brief introduction.',
    ctaTitle: 'Designing your company’s next possibilities together',
    ctaDesc: 'For business direction, technical challenges or new platforms, consult ONFORGE directly.',
  },
  ja: {
    title: (
      <>
        事業を設計し、
        <br />
        <span className="text-blue-600">技術で形にします</span>
      </>
    ),
    lead: 'ONFORGE（オンフォージ）は、企業の事業戦略と技術の実行をつなぐビジネスパートナーです。市場の機会を見いだし、持続可能なサービスや事業へと発展させられるよう、企画と開発をともに担います。',
    visit: 'ONFORGE のWebサイトへ',
    newWin: '（新しいウィンドウで開きます）',
    roleTitle: '技術はAICNSLが、事業とプラットフォームはONFORGEが担います',
    aicnsl: 'AI相談支援、ケアロボット、Physical AI、CNSL AI Engine、Edge AI・FPGAなどの技術研究開発を担当します。',
    onforge: '事業戦略、技術の事業化、デジタルプラットフォームやオンラインビジネスなど、技術が事業へとつながるプロセスを企画・構築します。',
    areasTitle: 'ONFORGEの7つの事業領域',
    areasLead: '戦略、研究開発、技術の事業化からデジタルプラットフォーム、オンラインビジネスまで、事業目標に必要な力をつなぎます。',
    areas: [
      ['Business Strategy', '企業経営・事業戦略', '市場と企業の力をあわせて分析し、事業の方向性と実行の優先順位を設計します。'],
      ['R&D & Commercialization', '国家R&D・技術の事業化', '企業の技術力と事業目標に合った研究開発と事業化の戦略を企画します。'],
      ['Partnership & Consortium', 'コンソーシアム・企業連携', '企業・研究機関・現場のニーズをつなぎ、共同事業の推進体制を設計します。'],
      ['Digital Platform Engineering', 'デジタルプラットフォーム開発', 'ユーザー体験、サービスポリシー、データと運用の仕組みをつなぎ、デジタルプラットフォームを開発します。'],
      ['Web & Commerce', 'Web・コマース構築', '企業の信頼と製品の強みを伝えるデジタルチャネルを企画・構築します。'],
      ['Brand & Growth', 'ブランディング・マーケティング戦略', '企業と製品の価値をお客様の言葉で伝え、市場参入の戦略を設計します。'],
      ['Technology Business', 'AI・エッジ・ロボティクスの事業化', 'AI、エッジコンピューティング、ロボティクス技術の産業応用と、技術製品の市場参入を企画します。'],
    ],
    howTitle: '企画から実行まで、ひとつの流れで',
    howLead: '診断や企画にとどまらず、技術的な実現可能性、運用方法、事業化の条件まであわせて検討します。',
    steps: [['Discover', '現状の把握'], ['Design', '戦略の設計'], ['Build', '開発・検証'], ['Grow', '事業化・改善']],
    notice: 'ONFORGEのサービスやご相談は、ONFORGEのWebサイト（onforge.co.kr）でご案内しています。本ページの内容は紹介のための要約です。',
    ctaTitle: '企業の次の可能性を、ともに設計します',
    ctaDesc: '事業の方向性、技術的な課題、新しいプラットフォームに関するご相談は、ONFORGEで承っています。',
  },
};

const ExternalLink = ({ className = '', children, newWin }) => (
  <a
    href={ONFORGE_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-1.5 min-h-12 px-6 rounded-xl font-bold text-sm md:text-base transition ${className}`}
  >
    {children}
    <span aria-hidden="true">↗</span>
    <span className="sr-only">{newWin}</span>
  </a>
);

const Onforge = ({ isDarkMode }) => {
  const { lang } = useLang();
  const c = COPY[lang];
  const muted = isDarkMode ? 'text-gray-400' : 'text-gray-600';
  const strong = isDarkMode ? 'text-gray-100' : 'text-gray-900';

  return (
    <div className="tab-page space-y-20 md:space-y-28">
      {/* 소개 */}
      <section aria-labelledby="onforge-title" className="max-w-3xl space-y-5 reveal-1">
        <Eyebrow>ONFORGE · Digital Business Builder</Eyebrow>
        <h1 id="onforge-title" className={`text-3xl md:text-5xl font-black leading-tight tracking-tight ${strong}`}>
          {c.title}
        </h1>
        <Lead isDarkMode={isDarkMode}>{c.lead}</Lead>
        <div className="pt-2">
          <ExternalLink newWin={c.newWin} className="bg-blue-600 hover:bg-blue-500 text-white shadow-md">{c.visit}</ExternalLink>
        </div>
      </section>

      {/* AICNSL과 역할 */}
      <section aria-labelledby="onforge-role-title" className="space-y-8">
        <div className="max-w-2xl space-y-3">
          <Eyebrow>AICNSL × ONFORGE</Eyebrow>
          <SectionTitle isDarkMode={isDarkMode}>
            <span id="onforge-role-title">{c.roleTitle}</span>
          </SectionTitle>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card isDarkMode={isDarkMode} className="p-6 md:p-8 space-y-3">
            <p className="text-xs font-bold text-blue-600 tracking-wider uppercase">Research & Engineering</p>
            <h3 className={`text-xl font-bold ${strong}`}>AICNSL</h3>
            <p className={`text-[15px] leading-relaxed ${muted}`}>
              {c.aicnsl}
            </p>
          </Card>
          <Card isDarkMode={isDarkMode} className="p-6 md:p-8 space-y-3">
            <p className="text-xs font-bold text-blue-600 tracking-wider uppercase">Strategy & Business</p>
            <h3 className={`text-xl font-bold ${strong}`}>ONFORGE</h3>
            <p className={`text-[15px] leading-relaxed ${muted}`}>
              {c.onforge}
            </p>
          </Card>
        </div>
      </section>

      {/* 사업 영역 */}
      <section aria-labelledby="onforge-areas-title" className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <Eyebrow>What We Do</Eyebrow>
          <SectionTitle isDarkMode={isDarkMode}>
            <span id="onforge-areas-title">{c.areasTitle}</span>
          </SectionTitle>
          <Lead isDarkMode={isDarkMode}>{c.areasLead}</Lead>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {c.areas.map(([en, name, desc], i) => (
            <li key={en}>
              <Card isDarkMode={isDarkMode} className="h-full p-6 space-y-2">
                <p className="text-xs font-bold text-blue-600 tracking-wider uppercase">
                  {String(i + 1).padStart(2, '0')} · {en}
                </p>
                <h3 className={`text-lg font-bold ${strong}`}>{name}</h3>
                <p className={`text-[15px] leading-relaxed ${muted}`}>{desc}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      {/* 일하는 방식 */}
      <section aria-labelledby="onforge-how-title" className="space-y-8">
        <div className="max-w-2xl space-y-3">
          <Eyebrow>How We Work</Eyebrow>
          <SectionTitle isDarkMode={isDarkMode}>
            <span id="onforge-how-title">{c.howTitle}</span>
          </SectionTitle>
          <Lead isDarkMode={isDarkMode}>{c.howLead}</Lead>
        </div>
        <ol className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {c.steps.map(([en, ko], i) => (
            <li key={en}>
              <Card isDarkMode={isDarkMode} className="h-full p-5 space-y-2">
                <span className="inline-flex h-8 w-8 rounded-full bg-blue-600 text-white text-sm font-bold items-center justify-center">
                  {i + 1}
                </span>
                <p className={`font-bold ${strong}`}>{en}</p>
                <p className={`text-sm ${muted}`}>{ko}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <Notice isDarkMode={isDarkMode}>{c.notice}</Notice>

      {/* 바로가기 */}
      <section
        aria-labelledby="onforge-cta-title"
        className="rounded-3xl bg-gradient-to-br from-slate-800 to-blue-900 text-white px-6 py-12 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="space-y-2">
          <h2 id="onforge-cta-title" className="text-2xl md:text-3xl font-black tracking-tight">
            {c.ctaTitle}
          </h2>
          <p className="text-blue-100 text-base">{c.ctaDesc}</p>
        </div>
        <ExternalLink newWin={c.newWin} className="bg-white text-blue-800 hover:bg-blue-50 shrink-0">onforge.co.kr</ExternalLink>
      </section>
    </div>
  );
};

export default Onforge;
