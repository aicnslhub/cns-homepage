import { Link } from 'react-router-dom';
import { AREA_ALTS, AREA_ALTS_EN, AREA_IMAGES, HOME_ALTS, HOME_ALTS_EN, IMAGES } from '../constants/images';
import { contentFor } from '../seo/content';
import { useLang } from '../i18n';
import ResponsiveImage from '../components/ResponsiveImage';
import { Card, CtaBanner, Eyebrow, Lead, Notice, PrimaryLink, SecondaryLink, SectionTitle } from '../components/ui';
import FaqList from '../components/FaqList';

const COPY = {
  ko: {
    heroAlt: '태블릿으로 상담 지원 화면을 보는 사람',
    heroTitle: (
      <>
        사람의 마음과 일상을
        <br />
        <span className="text-blue-600">지키는 AI</span>를 만듭니다
      </>
    ),
    heroLead:
      '에이아이씨앤에스엘(AICNSL)은 AI 상담 지원, 돌봄 로봇, Physical AI, Edge AI·FPGA를 연구·개발하는 딥테크 기업입니다. 판단하는 AI가 아니라, 사람이 사람을 더 잘 돕도록 곁에서 돕는 AI를 지향합니다.',
    ctaPrimary: '도입·실증 문의하기',
    ctaSecondary: '솔루션 살펴보기',
    areasTitle: 'AICNSL의 사업 분야',
    areasLead: '상담 현장부터 돌봄, 로봇, 온디바이스 AI까지 사람을 돕는 기술을 연구합니다.',
    more: (name) => `${name} 자세히 보기`,
    flagTitle: '말로 다 하지 못한 신호까지, 상담사가 놓치지 않도록',
    flagLead:
      '자신의 어려움을 말로 표현하기 힘든 다문화 가정, 홀로 지내는 어르신, 언어 표현이 어려운 분들은 위기에 처해도 먼저 도움을 요청하기 어렵습니다. AICNSL의 AI 상담 지원 솔루션은 상담 중 나타나는 변화를 함께 살펴, 상담사와 기관이 더 일찍 알아차릴 수 있도록 돕습니다.',
    steps: [
      { t: '듣고 살피기', d: '상담 중 대화의 흐름과 음성·표정의 변화를 함께 살핍니다.' },
      { t: '평소와 비교하기', d: '한 번의 측정이 아니라 내담자 본인의 평소 상태와 비교합니다.' },
      { t: '알려 주기', d: '달라진 점을 3단계 신호와 요약으로 상담사에게 전달합니다.' },
      { t: '사람이 판단하기', d: '최종 판단과 대응은 상담사와 기관의 전문 인력이 합니다.' },
    ],
    flagNotice: 'AICNSL의 솔루션은 의료적 진단이나 치료를 하지 않는 상담 보조 도구입니다. 최종 판단은 전문 인력이 합니다.',
    conceptAlt:
      'AI 상담 지원 서비스 개념도: 다문화 가정·독거 어르신·언어 표현이 어려운 분들의 음성·표정·대화 흐름을 AI가 평소 상태와 비교해 위험·주의·안심 3단계 신호로 상담사와 관제 센터, 자치단체·복지기관에 알리고 전문 인력이 최종 판단하는 흐름',
    privacyAlt: '음성 데이터를 기기 안에서 먼저 걸러 내고 보안 잠금과 인증을 거쳐 안전하게 다루는 개인정보 보호 설계 일러스트',
    privacyTitle: '민감한 정보일수록, 처음부터 보호를 전제로 설계합니다',
    privacyPoints: [
      ['기기 안에서 먼저 처리', '원본 음성·영상은 가능한 한 기기 안에서 처리하고, 분석에 필요한 비식별 특징값 위주로 다루도록 설계합니다.'],
      ['필요한 만큼만 수집', '목적에 필요한 최소한의 정보만 수집·보관하는 것을 원칙으로 합니다.'],
      ['기관 보안 요건에 맞춤', '도입 기관의 보안·개인정보 보호 기준에 맞춰 구성과 운영 방식을 협의합니다.'],
    ],
    faqTitle: '자주 묻는 질문',
    faqAll: '전체 보기',
    alts: AREA_ALTS,
    homeAlts: HOME_ALTS,
  },
  en: {
    heroAlt: 'A person viewing a counseling support screen on a tablet',
    heroTitle: (
      <>
        We build AI that <span className="text-blue-600">protects</span>
        <br />
        people’s well-being and daily lives
      </>
    ),
    heroLead:
      'AICNSL is a deep-tech company researching and developing AI counseling support, care robotics, Physical AI, and Edge AI & FPGA. We don’t build AI that judges people. We build AI that stays alongside, helping people support one another better.',
    ctaPrimary: 'Discuss adoption or a pilot',
    ctaSecondary: 'Explore solutions',
    areasTitle: 'What AICNSL works on',
    areasLead: 'From counseling settings to care, robotics and on-device AI, we research technology that helps people.',
    more: (name) => `Learn more about ${name}`,
    flagTitle: 'Helping counselors notice what clients can’t put into words',
    flagLead:
      'Multicultural families, older adults living alone and people who find it hard to express themselves often struggle to ask for help, even in a crisis. AICNSL’s AI counseling support looks at the changes that appear during a session, so counselors and institutions can notice them earlier.',
    steps: [
      { t: 'Listen and observe', d: 'Looks at conversation flow, voice and facial expression together during a session.' },
      { t: 'Compare with the usual', d: 'Compares the client with their own usual state, not a single measurement.' },
      { t: 'Inform', d: 'Shares what has changed with the counselor as a three-level signal and a summary.' },
      { t: 'People decide', d: 'Final judgment and response stay with counselors and institutional professionals.' },
    ],
    flagNotice: 'AICNSL’s solutions are counseling-assist tools. They do not diagnose or treat any condition, and final decisions are made by qualified professionals.',
    conceptAlt:
      'AI counseling support concept diagram: voice, facial expression and conversation flow from multicultural families, older adults living alone and people who find it hard to express themselves are compared with each person’s usual state, and three-level signals are shared with counselors, monitoring centers, local governments and welfare institutions, where professionals make the final decision',
    privacyAlt: 'Illustration of privacy by design: voice data is filtered on the device first and handled securely with locks and certification',
    privacyTitle: 'The more sensitive the data, the more protection is built in from the start',
    privacyPoints: [
      ['Processed on the device first', 'Raw voice and video are processed inside the device wherever possible, and the design focuses on de-identified features needed for analysis.'],
      ['Only what is needed', 'We collect and keep only the minimum information required for the purpose.'],
      ['Fitted to your security requirements', 'Configuration and operations are agreed according to each institution’s security and privacy standards.'],
    ],
    faqTitle: 'Frequently asked questions',
    faqAll: 'View all',
    alts: AREA_ALTS_EN,
    homeAlts: HOME_ALTS_EN,
  },
};

const Home = ({ isDarkMode }) => {
  const { lang, L } = useLang();
  const c = COPY[lang];
  const { areas, faqs } = contentFor(lang);
  const muted = isDarkMode ? 'text-gray-400' : 'text-gray-600';
  const strong = isDarkMode ? 'text-gray-100' : 'text-gray-900';

  return (
    <div className="tab-page space-y-24 md:space-y-32">
      {/* 히어로 */}
      <section aria-labelledby="hero-title" className="relative rounded-3xl overflow-hidden reveal-1">
        <ResponsiveImage
          image={IMAGES.hero}
          alt={c.heroAlt}
          sizes="(min-width: 1152px) 1152px, 100vw"
          priority
          className="absolute inset-0 w-full h-full object-cover object-[70%_center]"
        />
        {/* 글자 뒤(왼쪽)만 가리고 오른쪽 인물은 선명하게. 모바일은 글자가 전체 폭이라 조금 더 덮음 */}
        <div
          className={`absolute inset-0 ${
            isDarkMode
              ? 'bg-black/55 md:bg-transparent md:bg-gradient-to-r md:from-black/85 md:via-black/60 md:via-50% md:to-transparent md:to-[68%]'
              : 'bg-white/70 md:bg-transparent md:bg-gradient-to-r md:from-white/95 md:via-white/80 md:via-45% md:to-transparent md:to-[66%]'
          }`}
        />
        <div className="relative z-10 px-6 py-16 md:px-16 md:py-28 max-w-2xl space-y-6">
          <Eyebrow>Deep-tech AI for People</Eyebrow>
          <h1
            id="hero-title"
            className={`text-3xl md:text-5xl font-black tracking-tight leading-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
          >
            {c.heroTitle}
          </h1>
          <Lead isDarkMode={isDarkMode}>{c.heroLead}</Lead>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <PrimaryLink to={L('/inquiry')}>{c.ctaPrimary}</PrimaryLink>
            <SecondaryLink to={L('/products')} isDarkMode={isDarkMode}>
              {c.ctaSecondary}
            </SecondaryLink>
          </div>
        </div>
      </section>

      {/* 사업 분야 */}
      <section aria-labelledby="areas-title" className="space-y-10 reveal-2">
        <div className="max-w-2xl space-y-3">
          <Eyebrow>Business Areas</Eyebrow>
          <SectionTitle isDarkMode={isDarkMode}>
            <span id="areas-title">{c.areasTitle}</span>
          </SectionTitle>
          <Lead isDarkMode={isDarkMode}>{c.areasLead}</Lead>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {areas.map((b) => (
            <li key={b.id}>
              <Card isDarkMode={isDarkMode} className="h-full overflow-hidden flex flex-col hover:border-blue-500/50 transition">
                <ResponsiveImage
                  image={AREA_IMAGES.home[b.id]}
                  alt={c.homeAlts[b.id] ?? c.alts[b.id]}
                  sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                  className="w-full h-auto aspect-[4/3] object-cover"
                />
                <div className="p-6 space-y-2 flex-1 flex flex-col">
                  <p className="text-xs font-bold text-blue-600 tracking-wider uppercase">{b.en}</p>
                  <h3 className={`text-lg font-bold ${strong}`}>{b.name}</h3>
                  <p className={`text-[15px] leading-relaxed flex-1 ${muted}`}>{b.summary}</p>
                  <Link to={`${L('/products')}#${b.id}`} className="text-sm font-bold text-blue-600 hover:underline pt-2">
                    {c.more(b.name)} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      {/* 대표 솔루션: AI 상담 지원 */}
      <section aria-labelledby="flagship-title" className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div className="space-y-6">
          <Eyebrow>Flagship · AI Counseling Support</Eyebrow>
          <SectionTitle isDarkMode={isDarkMode}>
            <span id="flagship-title">{c.flagTitle}</span>
          </SectionTitle>
          <Lead isDarkMode={isDarkMode}>{c.flagLead}</Lead>
          <ol className="grid sm:grid-cols-2 gap-4">
            {c.steps.map((s, i) => (
              <li key={s.t} className="flex gap-3">
                <span className="shrink-0 h-8 w-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <p className={`font-bold ${strong}`}>{s.t}</p>
                  <p className={`text-sm leading-relaxed ${muted}`}>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <Notice isDarkMode={isDarkMode}>{c.flagNotice}</Notice>
        </div>
        <figure className="space-y-3">
          <Card isDarkMode={isDarkMode} className="overflow-hidden p-2">
            <ResponsiveImage
              image={IMAGES.home.serviceConcept}
              alt={c.conceptAlt}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="w-full h-auto rounded-xl"
            />
          </Card>
        </figure>
      </section>

      {/* 개인정보 보호 설계 */}
      <section aria-labelledby="privacy-title" className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <ResponsiveImage
          image={IMAGES.home.privacy}
          alt={c.privacyAlt}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="w-full h-auto order-last lg:order-first rounded-3xl"
        />
        <div className="space-y-6">
          <Eyebrow>Privacy by Design</Eyebrow>
          <SectionTitle isDarkMode={isDarkMode}>
            <span id="privacy-title">{c.privacyTitle}</span>
          </SectionTitle>
          <ul className="space-y-4">
            {c.privacyPoints.map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 shrink-0 rounded-full bg-emerald-500/15 text-emerald-600 flex items-center justify-center text-xs font-black"
                >
                  ✓
                </span>
                <div>
                  <p className={`font-bold ${strong}`}>{t}</p>
                  <p className={`text-[15px] leading-relaxed ${muted}`}>{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ 미리보기 */}
      <section aria-labelledby="faq-title" className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <SectionTitle isDarkMode={isDarkMode}>
            <span id="faq-title">{c.faqTitle}</span>
          </SectionTitle>
          <Link to={L('/faq')} className="text-sm font-bold text-blue-600 hover:underline shrink-0">
            {c.faqAll} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <FaqList items={faqs.slice(0, 4)} isDarkMode={isDarkMode} />
      </section>

      <CtaBanner isDarkMode={isDarkMode} />
    </div>
  );
};

export default Home;
