import { contentFor } from '../seo/content';
import { useLang } from '../i18n';
import FaqList from '../components/FaqList';
import { CtaBanner, Eyebrow, Lead } from '../components/ui';

const COPY = {
  ko: { title: '자주 묻는 질문', lead: 'AICNSL과 솔루션, 개인정보 처리, 도입 절차에 대해 자주 받는 질문을 모았습니다.' },
  en: { title: 'Frequently asked questions', lead: 'Common questions about AICNSL, our solutions, data handling and how to get started.' },
  ja: { title: 'よくあるご質問', lead: 'AICNSLとソリューション、個人情報の取り扱い、導入の流れについて、よくいただくご質問をまとめました。' },
};

const Faq = ({ isDarkMode }) => {
  const { lang } = useLang();
  const c = COPY[lang];
  const { faqs } = contentFor(lang);
  return (
    <div className="tab-page max-w-3xl mx-auto space-y-12">
      <section aria-labelledby="faq-page-title" className="space-y-4 reveal-1">
        <Eyebrow>FAQ</Eyebrow>
        <h1 id="faq-page-title" className={`text-3xl md:text-4xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          {c.title}
        </h1>
        <Lead isDarkMode={isDarkMode}>{c.lead}</Lead>
      </section>
      <FaqList items={faqs} isDarkMode={isDarkMode} />
      <CtaBanner isDarkMode={isDarkMode} />
    </div>
  );
};

export default Faq;
