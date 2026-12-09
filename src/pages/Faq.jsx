import { FAQS } from '../seo/content';
import FaqList from '../components/FaqList';
import { CtaBanner, Eyebrow, Lead } from '../components/ui';

const Faq = ({ isDarkMode }) => (
  <div className="tab-page max-w-3xl mx-auto space-y-12">
    <section aria-labelledby="faq-page-title" className="space-y-4 reveal-1">
      <Eyebrow>FAQ</Eyebrow>
      <h1 id="faq-page-title" className={`text-3xl md:text-4xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
        자주 묻는 질문
      </h1>
      <Lead isDarkMode={isDarkMode}>AICNSL과 솔루션, 개인정보 처리, 도입 절차에 대해 자주 받는 질문을 모았습니다.</Lead>
    </section>
    <FaqList items={FAQS} isDarkMode={isDarkMode} />
    <CtaBanner isDarkMode={isDarkMode} />
  </div>
);

export default Faq;
