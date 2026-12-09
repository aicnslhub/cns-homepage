// AICNSL 사업 분야 일러스트 (자체 제작 SVG, 외부 이미지 없음)
// 모든 일러스트는 같은 팔레트와 400x300 캔버스를 사용해 톤을 맞춥니다.

const palette = (dark) => ({
  bg: dark ? '#111827' : '#EEF4FF',
  bg2: dark ? '#1F2937' : '#E0EAFF',
  line: dark ? '#93C5FD' : '#1D4ED8',
  main: '#2563EB',
  sub: '#6366F1',
  accent: '#38BDF8',
  warm: '#F59E0B',
  ok: '#10B981',
  card: dark ? '#0B1220' : '#FFFFFF',
  muted: dark ? '#374151' : '#C7D7FE',
  text: dark ? '#E5E7EB' : '#1E293B',
});

const Frame = ({ title, children, className = '', dark }) => {
  const c = palette(dark);
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={title}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <rect width="400" height="300" rx="28" fill={c.bg} />
      <circle cx="330" cy="60" r="70" fill={c.bg2} />
      <circle cx="60" cy="250" r="56" fill={c.bg2} />
      {children(c)}
    </svg>
  );
};

export const CounselingIllust = ({ dark, className }) => (
  <Frame title="AI 상담 지원 일러스트: 대화와 음성 변화를 살펴 상담사에게 신호를 전달" dark={dark} className={className}>
    {(c) => (
      <g>
        <rect x="46" y="62" width="150" height="74" rx="18" fill={c.card} stroke={c.muted} strokeWidth="2" />
        <path d="M78 136 70 156 98 136Z" fill={c.card} stroke={c.muted} strokeWidth="2" strokeLinejoin="round" />
        <rect x="66" y="84" width="96" height="8" rx="4" fill={c.muted} />
        <rect x="66" y="102" width="70" height="8" rx="4" fill={c.muted} />
        <rect x="190" y="150" width="150" height="74" rx="18" fill={c.main} />
        <path d="M310 224 320 244 290 224Z" fill={c.main} />
        <path
          d="M208 187h12l6-16 10 34 10-46 10 50 8-22h12l6-10 8 20 6-10h14"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g transform="translate(262 46)">
          <rect width="42" height="98" rx="12" fill={c.text} />
          <circle cx="21" cy="22" r="11" fill="#475569" />
          <circle cx="21" cy="49" r="11" fill={c.warm} />
          <circle cx="21" cy="76" r="11" fill="#475569" />
        </g>
        <path d="M206 98c22 0 32 6 48 0" fill="none" stroke={c.accent} strokeWidth="3" strokeDasharray="4 7" strokeLinecap="round" />
        <circle cx="96" cy="210" r="26" fill={c.card} stroke={c.muted} strokeWidth="2" />
        <path d="M86 210c3 6 17 6 20 0" fill="none" stroke={c.line} strokeWidth="3" strokeLinecap="round" />
        <circle cx="88" cy="202" r="3" fill={c.line} />
        <circle cx="104" cy="202" r="3" fill={c.line} />
      </g>
    )}
  </Frame>
);

export const CareRobotIllust = ({ dark, className }) => (
  <Frame title="돌봄 로봇 일러스트: 어르신 곁에서 대화하고 안부를 확인하는 로봇" dark={dark} className={className}>
    {(c) => (
      <g>
        <rect x="40" y="218" width="320" height="10" rx="5" fill={c.muted} />
        <g transform="translate(150 60)">
          <rect x="22" y="0" width="4" height="22" rx="2" fill={c.line} />
          <circle cx="24" cy="0" r="8" fill={c.accent} />
          <rect x="-26" y="20" width="100" height="78" rx="30" fill={c.card} stroke={c.muted} strokeWidth="3" />
          <rect x="-12" y="36" width="72" height="44" rx="18" fill={c.text} />
          <circle cx="10" cy="56" r="6" fill={c.accent} />
          <circle cx="38" cy="56" r="6" fill={c.accent} />
          <path d="M16 68c5 5 11 5 16 0" fill="none" stroke={c.accent} strokeWidth="3" strokeLinecap="round" />
          <rect x="-16" y="104" width="80" height="54" rx="22" fill={c.main} />
          <path d="M24 122c-6-8-18-2-12 8l12 10 12-10c6-10-6-16-12-8Z" fill="#fff" />
        </g>
        <g transform="translate(270 96)">
          <rect width="92" height="56" rx="16" fill={c.card} stroke={c.muted} strokeWidth="2" />
          <path d="M18 74 26 56h18Z" fill={c.card} stroke={c.muted} strokeWidth="2" strokeLinejoin="round" />
          <rect x="14" y="16" width="62" height="7" rx="3.5" fill={c.muted} />
          <rect x="14" y="32" width="40" height="7" rx="3.5" fill={c.muted} />
        </g>
        <g transform="translate(46 110)">
          <rect width="70" height="44" rx="12" fill={c.card} stroke={c.muted} strokeWidth="2" />
          <path d="M16 24l10 10 20-20" fill="none" stroke={c.ok} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    )}
  </Frame>
);

export const PhysicalAIIllust = ({ dark, className }) => (
  <Frame title="Physical AI 일러스트: 센서로 공간을 인지하고 물체를 다루는 로봇 팔" dark={dark} className={className}>
    {(c) => (
      <g>
        <rect x="40" y="226" width="320" height="10" rx="5" fill={c.muted} />
        <rect x="84" y="200" width="80" height="26" rx="8" fill={c.text} />
        <path d="M124 200 150 120" stroke={c.main} strokeWidth="22" strokeLinecap="round" />
        <path d="M150 120 226 96" stroke={c.sub} strokeWidth="18" strokeLinecap="round" />
        <circle cx="150" cy="120" r="16" fill={c.card} stroke={c.line} strokeWidth="4" />
        <circle cx="226" cy="96" r="12" fill={c.card} stroke={c.line} strokeWidth="4" />
        <path d="M232 104 244 132M222 106 214 136" stroke={c.text} strokeWidth="7" strokeLinecap="round" />
        <rect x="206" y="170" width="52" height="52" rx="10" fill={c.warm} />
        <path d="M206 170 220 158h52l-14 12Z" fill="#FBBF24" />
        <path d="M258 170 272 158v52l-14 12Z" fill="#D97706" />
        <g stroke={c.accent} strokeWidth="2.5" strokeDasharray="5 6" fill="none">
          <path d="M320 70 258 164" />
          <path d="M320 70 214 168" />
        </g>
        <rect x="304" y="50" width="36" height="28" rx="8" fill={c.text} />
        <circle cx="322" cy="64" r="8" fill={c.accent} />
        <g fill={c.accent}>
          <circle cx="232" cy="164" r="3" />
          <circle cx="258" cy="196" r="3" />
          <circle cx="206" cy="196" r="3" />
        </g>
      </g>
    )}
  </Frame>
);

export const EngineIllust = ({ dark, className }) => (
  <Frame title="CNSL AI Engine 일러스트: 텍스트, 음성, 영상 신호를 하나로 해석하는 AI 엔진" dark={dark} className={className}>
    {(c) => (
      <g>
        <g fill="none" strokeWidth="3" strokeLinecap="round">
          <path d="M96 80C150 80 150 150 190 150" stroke={c.main} />
          <path d="M96 150h94" stroke={c.sub} />
          <path d="M96 220C150 220 150 150 190 150" stroke={c.accent} />
          <path d="M262 150h46" stroke={c.line} strokeDasharray="6 6" />
        </g>
        <g transform="translate(48 58)">
          <rect width="48" height="44" rx="12" fill={c.card} stroke={c.muted} strokeWidth="2" />
          <text x="24" y="29" textAnchor="middle" fontSize="16" fontWeight="800" fill={c.main} fontFamily="sans-serif">T</text>
        </g>
        <g transform="translate(48 128)">
          <rect width="48" height="44" rx="12" fill={c.card} stroke={c.muted} strokeWidth="2" />
          <path d="M10 22h6l4-10 6 20 6-14 4 4h6" fill="none" stroke={c.sub} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(48 198)">
          <rect width="48" height="44" rx="12" fill={c.card} stroke={c.muted} strokeWidth="2" />
          <circle cx="24" cy="22" r="12" fill="none" stroke={c.accent} strokeWidth="3" />
          <circle cx="20" cy="19" r="2" fill={c.accent} />
          <circle cx="28" cy="19" r="2" fill={c.accent} />
        </g>
        <polygon points="226,96 273,123 273,177 226,204 179,177 179,123" fill={c.main} />
        <polygon points="226,116 256,133 256,167 226,184 196,167 196,133" fill={c.sub} />
        <circle cx="226" cy="150" r="14" fill="#fff" />
        <g transform="translate(308 118)">
          <rect width="56" height="64" rx="14" fill={c.card} stroke={c.muted} strokeWidth="2" />
          <rect x="12" y="38" width="8" height="14" rx="2" fill={c.ok} />
          <rect x="24" y="28" width="8" height="24" rx="2" fill={c.accent} />
          <rect x="36" y="18" width="8" height="34" rx="2" fill={c.main} />
        </g>
      </g>
    )}
  </Frame>
);

export const EdgeChipIllust = ({ dark, className }) => (
  <Frame title="Edge AI·FPGA 일러스트: 기기 안에서 데이터를 처리하는 저전력 AI 칩" dark={dark} className={className}>
    {(c) => (
      <g>
        <g stroke={c.line} strokeWidth="4" strokeLinecap="round">
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <path d={`M${152 + i * 24} 70v-20`} />
              <path d={`M${152 + i * 24} 230v20`} />
              <path d={`M100 ${102 + i * 24}h-20`} />
              <path d={`M300 ${102 + i * 24}h20`} />
            </g>
          ))}
        </g>
        <rect x="100" y="70" width="200" height="160" rx="22" fill={c.text} />
        <rect x="128" y="96" width="144" height="108" rx="14" fill={c.main} />
        <g fill="#fff" opacity="0.9">
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((k) => (
              <rect key={`${r}-${k}`} x={142 + k * 24} y={108 + r * 22} width="16" height="14" rx="3" opacity={(r + k) % 3 === 0 ? 1 : 0.45} />
            )),
          )}
        </g>
        <path d="M58 46l-12 22h12l-8 20" fill="none" stroke={c.warm} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="200" y="276" textAnchor="middle" fontSize="15" fontWeight="800" fill={c.line} fontFamily="sans-serif" letterSpacing="3">
          ON-DEVICE
        </text>
      </g>
    )}
  </Frame>
);

export const AutomationIllust = ({ dark, className }) => (
  <Frame title="AI 업무 자동화 일러스트: 기록과 보고서 초안을 자동으로 정리" dark={dark} className={className}>
    {(c) => (
      <g>
        <g transform="translate(70 56)">
          <rect x="18" y="14" width="130" height="170" rx="16" fill={c.muted} />
          <rect width="130" height="170" rx="16" fill={c.card} stroke={c.muted} strokeWidth="2" />
          <rect x="18" y="22" width="70" height="10" rx="5" fill={c.main} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="18" y={50 + i * 20} width={i % 2 ? 72 : 94} height="8" rx="4" fill={c.muted} />
          ))}
          <circle cx="104" cy="148" r="16" fill={c.ok} />
          <path d="M96 148l6 6 10-12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(286 120)">
          <circle r="46" fill={c.sub} />
          <circle r="18" fill={c.bg} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <rect key={a} x="-8" y="-58" width="16" height="18" rx="4" fill={c.sub} transform={`rotate(${a})`} />
          ))}
        </g>
        <g transform="translate(250 208)">
          <circle r="24" fill={c.accent} />
          <circle r="9" fill={c.bg} />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <rect key={a} x="-5" y="-32" width="10" height="11" rx="3" fill={c.accent} transform={`rotate(${a})`} />
          ))}
        </g>
      </g>
    )}
  </Frame>
);

export const PrivacyIllust = ({ dark, className }) => (
  <Frame title="개인정보 보호 일러스트: 원본 데이터는 기기 안에서 처리하고 보호" dark={dark} className={className}>
    {(c) => (
      <g>
        <path d="M200 44 280 74v64c0 50-34 88-80 104-46-16-80-54-80-104V74Z" fill={c.main} />
        <path d="M200 64 262 88v50c0 38-26 68-62 82-36-14-62-44-62-82V88Z" fill={c.sub} />
        <rect x="174" y="128" width="52" height="42" rx="8" fill="#fff" />
        <path d="M184 128v-12a16 16 0 0 1 32 0v12" fill="none" stroke="#fff" strokeWidth="8" />
        <circle cx="200" cy="146" r="6" fill={c.sub} />
        <rect x="197" y="148" width="6" height="12" rx="3" fill={c.sub} />
        <g transform="translate(40 176)">
          <rect width="64" height="44" rx="10" fill={c.card} stroke={c.muted} strokeWidth="2" />
          <path d="M14 22h6l4-8 6 16 6-12 4 4h8" fill="none" stroke={c.line} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(296 176)">
          <rect width="64" height="44" rx="10" fill={c.card} stroke={c.muted} strokeWidth="2" />
          <g fill={c.accent}>
            <circle cx="16" cy="16" r="3" />
            <circle cx="32" cy="12" r="3" />
            <circle cx="48" cy="20" r="3" />
            <circle cx="24" cy="30" r="3" />
            <circle cx="42" cy="32" r="3" />
          </g>
        </g>
      </g>
    )}
  </Frame>
);

export const NotFoundIllust = ({ dark, className }) => (
  <Frame title="페이지를 찾을 수 없음" dark={dark} className={className}>
    {(c) => (
      <g>
        <text x="200" y="150" textAnchor="middle" fontSize="96" fontWeight="900" fill={c.main} fontFamily="sans-serif">
          404
        </text>
        <rect x="120" y="182" width="160" height="10" rx="5" fill={c.muted} />
        <circle cx="200" cy="232" r="22" fill={c.card} stroke={c.muted} strokeWidth="2" />
        <path d="M200 216v18M200 242v2" stroke={c.warm} strokeWidth="5" strokeLinecap="round" />
      </g>
    )}
  </Frame>
);
