// 질문/답변을 HTML에 그대로 노출(details)해 검색엔진·AI 검색이 읽을 수 있게 합니다.
const FaqList = ({ items, isDarkMode }) => (
  <div className="space-y-3">
    {items.map((f) => (
      <details
        key={f.q}
        className={`group border rounded-2xl px-5 py-4 ${isDarkMode ? 'border-gray-800 bg-gray-900/40' : 'border-gray-200 bg-white'}`}
      >
        <summary
          className={`cursor-pointer list-none flex justify-between gap-4 font-bold text-base ${
            isDarkMode ? 'text-gray-100' : 'text-gray-900'
          }`}
        >
          <h3 className="inline">{f.q}</h3>
          <span aria-hidden="true" className="text-blue-600 text-xl leading-none transition group-open:rotate-45">
            +
          </span>
        </summary>
        <p className={`pt-3 text-[15px] leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{f.a}</p>
      </details>
    ))}
  </div>
);

export default FaqList;
