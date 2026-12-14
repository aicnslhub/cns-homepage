import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AREA_ALTS, AREA_IMAGES } from '../constants/images';
import { BUSINESS_AREAS } from '../seo/content';
import ResponsiveImage from '../components/ResponsiveImage';
import { Card, CtaBanner, Eyebrow, Lead, Notice } from '../components/ui';

const Products = ({ isDarkMode }) => {
  const { hash } = useLocation();
  const muted = isDarkMode ? 'text-gray-400' : 'text-gray-600';
  const strong = isDarkMode ? 'text-gray-100' : 'text-gray-900';

  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
  }, [hash]);

  return (
    <div className="tab-page space-y-20 md:space-y-28">
      <section aria-labelledby="products-title" className="max-w-3xl space-y-5 reveal-1">
        <Eyebrow>Solutions & Research</Eyebrow>
        <h1 id="products-title" className={`text-3xl md:text-5xl font-black leading-tight tracking-tight ${strong}`}>
          AICNSL 솔루션과 연구 분야
        </h1>
        <Lead isDarkMode={isDarkMode}>
          상담 현장의 AI 상담 지원을 중심으로, 돌봄 로봇과 Physical AI, 온디바이스 AI까지 하나의 기술 기반 위에서
          연구·개발하고 있습니다.
        </Lead>
        <nav aria-label="솔루션 바로가기" className="flex flex-wrap gap-2 pt-2">
          {BUSINESS_AREAS.map((b) => (
            <a
              key={b.id}
              href={`#${b.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(b.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                if (!import.meta.env.VITE_PREVIEW) window.history.replaceState(null, '', `#${b.id}`);
              }}
              className={`px-3.5 py-2 rounded-full border text-sm font-semibold ${
                isDarkMode ? 'border-gray-700 text-gray-300 hover:bg-gray-800' : 'border-gray-300 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {b.name}
            </a>
          ))}
        </nav>
      </section>

      {BUSINESS_AREAS.map((b, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={b.id}
            id={b.id}
            aria-labelledby={`${b.id}-title`}
            className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center"
          >
            <div className={flip ? 'lg:order-last' : ''}>
              {b.id === 'counseling' ? (
                <figure className="space-y-3">
                  <Card isDarkMode={isDarkMode} className="overflow-hidden p-2">
                    <ResponsiveImage
                      image={AREA_IMAGES.products.counseling}
                      alt="AI 상담 지원 흐름도: 상담 현장의 음성·표정·대화를 AI가 평소 상태 기준선과 비교해 정상·주의·관심 필요 신호와 상담 기록 요약 초안으로 상담사와 기관의 확인을 돕는 과정"
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className="w-full h-auto rounded-xl"
                    />
                  </Card>
                  <figcaption className={`text-sm ${muted}`}>서비스 흐름 개념도 (예시 이미지)</figcaption>
                </figure>
              ) : (
                <ResponsiveImage
                  image={AREA_IMAGES.products[b.id]}
                  alt={AREA_ALTS[b.id]}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="w-full h-auto rounded-3xl"
                />
              )}
            </div>
            <div className="space-y-5">
              <p className="text-xs md:text-sm font-bold text-blue-600 uppercase tracking-[0.14em]">
                {String(i + 1).padStart(2, '0')} · {b.en}
              </p>
              <h2 id={`${b.id}-title`} className={`text-2xl md:text-3xl font-black tracking-tight ${strong}`}>
                {b.name}
              </h2>
              <p className={`text-base md:text-lg leading-relaxed ${muted}`}>{b.summary}</p>
              <ul className="space-y-2.5">
                {b.points.map((p) => (
                  <li key={p} className={`flex gap-3 text-[15px] leading-relaxed ${strong}`}>
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    {p}
                  </li>
                ))}
              </ul>
              {b.note && <Notice isDarkMode={isDarkMode}>{b.note}</Notice>}
            </div>
          </section>
        );
      })}

      <Notice isDarkMode={isDarkMode}>
        일부 솔루션은 연구개발 및 실증 단계에 있으며, 기능과 사양은 개발 과정에서 변경될 수 있습니다. 도입 가능 범위와
        일정은 문의를 통해 안내드립니다.
      </Notice>

      <CtaBanner isDarkMode={isDarkMode} />
    </div>
  );
};

export default Products;
