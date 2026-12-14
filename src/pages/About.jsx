import { IMAGES } from '../constants/images';
import { SITE } from '../constants/site';
import { contentFor } from '../seo/content';
import { useLang } from '../i18n';
import ResponsiveImage from '../components/ResponsiveImage';
import { Card, CtaBanner, Eyebrow, Lead, SectionTitle } from '../components/ui';

const COPY = {
  ko: {
    title: (
      <>
        판단하는 AI가 아니라,
        <br />
        사람을 <span className="text-blue-600">지키는 AI</span>를 만듭니다
      </>
    ),
    lead:
      '에이아이씨앤에스엘(AICNSL)은 사람의 마음과 일상을 돕는 기술을 연구하는 딥테크 기업입니다. 상담 현장의 AI 상담 지원부터 돌봄 로봇, Physical AI, Edge AI·FPGA, AI 업무 자동화까지, 도움이 가장 필요한 곳에서 사람이 사람을 더 잘 도울 수 있도록 기술을 만듭니다.',
    teamAlt: '연구실에서 서비스와 데이터 화면을 함께 검토하는 팀',
    teamCaption: '이해를 돕기 위한 예시 이미지',
    principlesTitle: 'AICNSL이 기술을 만드는 원칙',
    principles: [
      { t: '판단보다 도움', d: '사람을 단정하고 등급을 매기는 AI가 아니라, 변화를 먼저 알아차리고 전문가에게 조용히 알려 주는 AI를 만듭니다.' },
      { t: '평균이 아닌 개인', d: '사람의 마음은 날씨처럼 변합니다. 다른 사람과의 비교보다 그 사람의 평소 상태와의 차이에 주목합니다.' },
      { t: '보호를 전제로 한 설계', d: '민감한 정보는 가능한 한 기기 안에서 처리하고, 필요한 만큼만 다루는 것을 기본 원칙으로 합니다.' },
      { t: '사람이 마지막 판단', d: 'AI는 보조 도구입니다. 의료적 진단이나 치료를 대신하지 않으며, 최종 판단은 언제나 전문 인력이 합니다.' },
    ],
    companyTitle: '회사 개요',
    facts: (areas) => [
      ['회사명', `${SITE.legalName} (${SITE.name})`],
      ['영문명', SITE.nameEn],
      ['대표', SITE.ceo],
      ['사업 분야', areas.map((b) => b.name).join(', ')],
      ['주소', SITE.address],
      ['문의', SITE.contactEmail],
    ],
  },
  en: {
    title: (
      <>
        Not AI that judges people,
        <br />
        but AI that <span className="text-blue-600">protects</span> them
      </>
    ),
    lead:
      'AICNSL is a Korean deep-tech company researching technology that supports people’s well-being and daily lives. From AI counseling support to care robotics, Physical AI, Edge AI & FPGA and AI automation, we build technology that helps people support one another where help is needed most.',
    teamAlt: 'A team reviewing service and data screens together in a lab',
    teamCaption: 'Illustrative image',
    principlesTitle: 'How AICNSL builds technology',
    principles: [
      { t: 'Help over judgment', d: 'We don’t build AI that labels or ranks people. We build AI that notices change early and quietly lets professionals know.' },
      { t: 'The individual, not the average', d: 'People’s states change like the weather. We focus on how someone differs from their own usual state, not on comparisons with others.' },
      { t: 'Protection by design', d: 'Sensitive data is processed inside the device wherever possible, and we handle only what is needed.' },
      { t: 'People make the final call', d: 'AI is an assistive tool. It does not replace medical diagnosis or treatment, and final decisions always rest with qualified professionals.' },
    ],
    companyTitle: 'Company overview',
    facts: (areas) => [
      ['Company', `${SITE.nameEn} (${SITE.legalName})`],
      ['CEO', SITE.ceo],
      ['Business areas', areas.map((b) => b.name).join(', ')],
      ['Address', SITE.address],
      ['Contact', SITE.contactEmail],
    ],
  },
  ja: {
    title: (
      <>
        人を判断するAIではなく、
        <br />
        人を<span className="text-blue-600">守るAI</span>をつくります
      </>
    ),
    lead:
      'AICNSL（エーアイシーエヌエスエル）は、人の心と日常を支える技術を研究する韓国のディープテック企業です。相談現場でのAI相談支援からケアロボット、Physical AI、Edge AI・FPGA、AI業務自動化まで、支援が最も必要とされる場所で、人が人をよりよく支えられる技術をつくっています。',
    teamAlt: '研究室でサービスとデータの画面を一緒に確認するチーム',
    teamCaption: 'イメージ画像',
    principlesTitle: 'AICNSLが技術をつくるうえでの原則',
    principles: [
      { t: '判断より支援', d: '人を決めつけたり順位づけたりするAIではなく、変化にいち早く気づき、専門家にそっと知らせるAIをつくります。' },
      { t: '平均ではなく一人ひとり', d: '人の心は天気のように移り変わります。他人との比較ではなく、その人のふだんの状態との違いに注目します。' },
      { t: '保護を前提とした設計', d: '機微な情報は可能な限り機器内で処理し、必要な分だけを扱うことを基本原則としています。' },
      { t: '最終判断は人が行う', d: 'AIはあくまで補助ツールです。医療的な診断や治療に代わるものではなく、最終的な判断は常に専門スタッフが行います。' },
    ],
    companyTitle: '会社概要',
    facts: (areas) => [
      ['会社名', `${SITE.nameEn}（${SITE.legalName}）`],
      ['代表者', SITE.ceo],
      ['事業分野', areas.map((b) => b.name).join('、')],
      ['所在地', SITE.address],
      ['お問い合わせ', SITE.contactEmail],
    ],
  },
};

const About = ({ isDarkMode }) => {
  const { lang } = useLang();
  const c = COPY[lang];
  const { areas } = contentFor(lang);
  const muted = isDarkMode ? 'text-gray-400' : 'text-gray-600';
  const strong = isDarkMode ? 'text-gray-100' : 'text-gray-900';

  const facts = c.facts(areas).filter(([, v]) => v);

  return (
    <div className="tab-page space-y-24 md:space-y-28">
      <section aria-labelledby="about-title" className="max-w-3xl space-y-5 reveal-1">
        <Eyebrow>About AICNSL</Eyebrow>
        <h1 id="about-title" className={`text-3xl md:text-5xl font-black leading-tight tracking-tight ${strong}`}>
          {c.title}
        </h1>
        <Lead isDarkMode={isDarkMode}>{c.lead}</Lead>
      </section>

      <figure className="reveal-2 space-y-3">
        <Card isDarkMode={isDarkMode} className="overflow-hidden p-2">
          <ResponsiveImage
            image={IMAGES.team}
            alt={c.teamAlt}
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="w-full h-auto rounded-xl"
          />
        </Card>
        <figcaption className={`text-sm ${muted}`}>{c.teamCaption}</figcaption>
      </figure>

      <section aria-labelledby="principles-title" className="space-y-10">
        <div className="space-y-3">
          <Eyebrow>Our Principles</Eyebrow>
          <SectionTitle isDarkMode={isDarkMode}>
            <span id="principles-title">{c.principlesTitle}</span>
          </SectionTitle>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {c.principles.map((p, i) => (
            <li key={p.t}>
              <Card isDarkMode={isDarkMode} className="h-full p-6 md:p-8 space-y-3">
                <p className="text-sm font-black text-blue-600">0{i + 1}</p>
                <h3 className={`text-xl font-bold ${strong}`}>{p.t}</h3>
                <p className={`text-[15px] leading-relaxed ${muted}`}>{p.d}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="company-title" className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 items-start">
        <div className="space-y-3">
          <Eyebrow>Company</Eyebrow>
          <SectionTitle isDarkMode={isDarkMode}>
            <span id="company-title">{c.companyTitle}</span>
          </SectionTitle>
        </div>
        <Card isDarkMode={isDarkMode} className="overflow-hidden">
          <dl className={`divide-y ${isDarkMode ? 'divide-gray-800' : 'divide-gray-200'}`}>
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[110px_1fr] md:grid-cols-[140px_1fr] gap-4 px-5 md:px-6 py-4">
                <dt className={`text-sm font-bold ${muted}`}>{k}</dt>
                <dd className={`text-[15px] ${strong}`}>{v}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </section>

      <CtaBanner isDarkMode={isDarkMode} />
    </div>
  );
};

export default About;
