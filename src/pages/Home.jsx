import { Link } from 'react-router-dom';
import { AREA_ALTS, AREA_IMAGES, HOME_ALTS, IMAGES } from '../constants/images';
import { BUSINESS_AREAS, FAQS } from '../seo/content';
import ResponsiveImage from '../components/ResponsiveImage';
import { Card, CtaBanner, Eyebrow, Lead, Notice, PrimaryLink, SecondaryLink, SectionTitle } from '../components/ui';
import FaqList from '../components/FaqList';

const STEPS = [
  { t: '듣고 살피기', d: '상담 중 대화의 흐름과 음성·표정의 변화를 함께 살핍니다.' },
  { t: '평소와 비교하기', d: '한 번의 측정이 아니라 내담자 본인의 평소 상태와 비교합니다.' },
  { t: '알려 주기', d: '달라진 점을 3단계 신호와 요약으로 상담사에게 전달합니다.' },
  { t: '사람이 판단하기', d: '최종 판단과 대응은 상담사와 기관의 전문 인력이 합니다.' },
];

const PRIVACY_POINTS = [
  ['기기 안에서 먼저 처리', '원본 음성·영상은 가능한 한 기기 안에서 처리하고, 분석에 필요한 비식별 특징값 위주로 다루도록 설계합니다.'],
  ['필요한 만큼만 수집', '목적에 필요한 최소한의 정보만 수집·보관하는 것을 원칙으로 합니다.'],
  ['기관 보안 요건에 맞춤', '도입 기관의 보안·개인정보 보호 기준에 맞춰 구성과 운영 방식을 협의합니다.'],
];

const Home = ({ isDarkMode }) => {
  const muted = isDarkMode ? 'text-gray-400' : 'text-gray-600';
  const strong = isDarkMode ? 'text-gray-100' : 'text-gray-900';

  return (
    <div className="tab-page space-y-24 md:space-y-32">
      {/* 히어로 */}
      <section aria-labelledby="hero-title" className="relative rounded-3xl overflow-hidden reveal-1">
        <ResponsiveImage
          image={IMAGES.hero}
          alt="태블릿으로 상담 지원 화면을 보는 사람"
          sizes="(min-width: 1152px) 1152px, 100vw"
          priority
          className="absolute inset-0 w-full h-full object-cover object-[70%_center]"
        />
        <div
          className={`absolute inset-0 ${
            isDarkMode
              ? 'bg-gradient-to-r from-black/85 via-black/65 to-black/20'
              : 'bg-gradient-to-r from-white/95 via-white/85 to-white/10'
          }`}
        />
        <div className="relative z-10 px-6 py-16 md:px-16 md:py-28 max-w-2xl space-y-6">
          <Eyebrow>Deep-tech AI for People</Eyebrow>
          <h1
            id="hero-title"
            className={`text-3xl md:text-5xl font-black tracking-tight leading-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
          >
            사람의 마음과 일상을
            <br />
            <span className="text-blue-600">지키는 AI</span>를 만듭니다
          </h1>
          <Lead isDarkMode={isDarkMode}>
            에이아이씨앤에스엘(AICNSL)은 AI 상담 지원, 돌봄 로봇, Physical AI, Edge AI·FPGA를 연구·개발하는 딥테크
            기업입니다. 판단하는 AI가 아니라, 사람이 사람을 더 잘 돕도록 곁에서 돕는 AI를 지향합니다.
          </Lead>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <PrimaryLink to="/inquiry">도입·실증 문의하기</PrimaryLink>
            <SecondaryLink to="/products" isDarkMode={isDarkMode}>
              솔루션 살펴보기
            </SecondaryLink>
          </div>
        </div>
      </section>

      {/* 사업 분야 */}
      <section aria-labelledby="areas-title" className="space-y-10 reveal-2">
        <div className="max-w-2xl space-y-3">
          <Eyebrow>Business Areas</Eyebrow>
          <SectionTitle isDarkMode={isDarkMode}>
            <span id="areas-title">AICNSL의 사업 분야</span>
          </SectionTitle>
          <Lead isDarkMode={isDarkMode}>상담 현장부터 돌봄, 로봇, 온디바이스 AI까지 사람을 돕는 기술을 연구합니다.</Lead>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BUSINESS_AREAS.map((b) => {
            return (
              <li key={b.id}>
                <Card isDarkMode={isDarkMode} className="h-full overflow-hidden flex flex-col hover:border-blue-500/50 transition">
                  <ResponsiveImage
                    image={AREA_IMAGES.home[b.id]}
                    alt={HOME_ALTS[b.id] ?? AREA_ALTS[b.id]}
                    sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                    className="w-full h-auto aspect-[4/3] object-cover"
                  />
                  <div className="p-6 space-y-2 flex-1 flex flex-col">
                    <p className="text-xs font-bold text-blue-600 tracking-wider uppercase">{b.en}</p>
                    <h3 className={`text-lg font-bold ${strong}`}>{b.name}</h3>
                    <p className={`text-[15px] leading-relaxed flex-1 ${muted}`}>{b.summary}</p>
                    <Link to={`/products#${b.id}`} className="text-sm font-bold text-blue-600 hover:underline pt-2">
                      {b.name} 자세히 보기 <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 대표 솔루션: AI 상담 지원 */}
      <section aria-labelledby="flagship-title" className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div className="space-y-6">
          <Eyebrow>Flagship · AI Counseling Support</Eyebrow>
          <SectionTitle isDarkMode={isDarkMode}>
            <span id="flagship-title">말로 다 하지 못한 신호까지, 상담사가 놓치지 않도록</span>
          </SectionTitle>
          <Lead isDarkMode={isDarkMode}>
            자신의 어려움을 말로 표현하기 힘든 다문화 가정, 홀로 지내는 어르신, 언어 표현이 어려운 분들은 위기에
            처해도 먼저 도움을 요청하기 어렵습니다. AICNSL의 AI 상담 지원 솔루션은 상담 중 나타나는 변화를 함께
            살펴, 상담사와 기관이 더 일찍 알아차릴 수 있도록 돕습니다.
          </Lead>
          <ol className="grid sm:grid-cols-2 gap-4">
            {STEPS.map((s, i) => (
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
          <Notice isDarkMode={isDarkMode}>
            AICNSL의 솔루션은 의료적 진단이나 치료를 하지 않는 상담 보조 도구입니다. 최종 판단은 전문 인력이 합니다.
          </Notice>
        </div>
        <figure className="space-y-3">
          <Card isDarkMode={isDarkMode} className="overflow-hidden p-2">
            <ResponsiveImage
              image={IMAGES.home.serviceConcept}
              alt="AI 상담 지원 서비스 개념도: 다문화 가정·독거 어르신·언어 표현이 어려운 분들의 음성·표정·대화 흐름을 AI가 평소 상태와 비교해 위험·주의·안심 3단계 신호로 상담사와 관제 센터, 자치단체·복지기관에 알리고 전문 인력이 최종 판단하는 흐름"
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
          alt="음성 데이터를 기기 안에서 먼저 걸러 내고 보안 잠금과 인증을 거쳐 안전하게 다루는 개인정보 보호 설계 일러스트"
          sizes="(min-width: 1024px) 560px, 100vw"
          className="w-full h-auto order-last lg:order-first rounded-3xl"
        />
        <div className="space-y-6">
          <Eyebrow>Privacy by Design</Eyebrow>
          <SectionTitle isDarkMode={isDarkMode}>
            <span id="privacy-title">민감한 정보일수록, 처음부터 보호를 전제로 설계합니다</span>
          </SectionTitle>
          <ul className="space-y-4">
            {PRIVACY_POINTS.map(([t, d]) => (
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
            <span id="faq-title">자주 묻는 질문</span>
          </SectionTitle>
          <Link to="/faq" className="text-sm font-bold text-blue-600 hover:underline shrink-0">
            전체 보기 <span aria-hidden="true">→</span>
          </Link>
        </div>
        <FaqList items={FAQS.slice(0, 4)} isDarkMode={isDarkMode} />
      </section>

      <CtaBanner isDarkMode={isDarkMode} />
    </div>
  );
};

export default Home;
