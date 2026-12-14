import { Link } from 'react-router-dom';
import { SITE } from '../constants/site';
import { useLang } from '../i18n';

// 개인정보 보호법 제30조에 따른 개인정보처리방침 초안입니다.
// [확인 필요] 표시는 운영 배포 전 실제 정보로 채우고, 법무 검토를 받아야 합니다.
const TBD = ({ children }) => <mark className="bg-amber-200/70 text-amber-950 px-1 rounded">[확인 필요: {children}]</mark>;

const PrivacyKo = ({ isDarkMode }) => {
  const h2 = `text-xl font-bold pt-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`;
  const body = `space-y-3 text-[15px] leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`;
  const officer = SITE.privacyOfficer || <TBD>개인정보 보호책임자 성명·직책</TBD>;

  return (
    <article className="tab-page max-w-3xl mx-auto space-y-4" aria-labelledby="privacy-page-title">
      <h1 id="privacy-page-title" className={`text-3xl md:text-4xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
        개인정보처리방침
      </h1>
      <p className={body}>
        {SITE.legalName}(이하 &lsquo;회사&rsquo;)는 「개인정보 보호법」 등 관련 법령을 준수하며, 정보주체의 개인정보를 보호하고 이와
        관련한 고충을 신속하고 원활하게 처리하기 위하여 다음과 같이 개인정보처리방침을 수립·공개합니다.
      </p>

      <section className={body}>
        <h2 className={h2}>1. 개인정보의 처리 목적</h2>
        <p>회사는 홈페이지를 통한 도입·협력 문의의 접수, 문의 내용 확인 및 회신을 위해 개인정보를 처리합니다. 처리한 개인정보는 이 목적 외의 용도로 이용하지 않으며, 목적이 바뀌는 경우 별도의 동의를 받는 등 필요한 조치를 이행합니다.</p>
      </section>

      <section className={body}>
        <h2 className={h2}>2. 처리하는 개인정보 항목</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>도입·협력 문의(필수): 기관·회사명, 담당자 성함, 이메일, 문의 내용</li>
          <li>도입·협력 문의(선택): 연락처</li>
          <li>서비스 이용 과정에서 자동 생성될 수 있는 정보: 접속 일시, 접속 IP 주소, 브라우저 정보 등 서버 접속 기록</li>
        </ul>
      </section>

      <section className={body}>
        <h2 className={h2}>3. 개인정보의 처리 및 보유 기간</h2>
        <p>문의 관련 개인정보는 문의 처리 완료 후 1년간 보관한 뒤 파기합니다. 다만 관계 법령에 따라 보존할 필요가 있는 경우에는 해당 법령에서 정한 기간 동안 보관합니다.</p>
      </section>

      <section className={body}>
        <h2 className={h2}>4. 개인정보의 제3자 제공</h2>
        <p>회사는 정보주체의 동의, 법률의 특별한 규정 등 「개인정보 보호법」 제17조 및 제18조에 해당하는 경우를 제외하고는 개인정보를 제3자에게 제공하지 않습니다.</p>
      </section>

      <section className={body}>
        <h2 className={h2}>5. 개인정보 처리의 위탁 및 국외 이전</h2>
        <p>
          회사는 홈페이지 운영을 위해 클라우드 서비스(Amazon Web Services, 서울 리전)를 이용합니다. 위탁 및 국외 이전에 관한 구체적인 사항은{' '}
          <TBD>위탁 업체·위탁 업무·국외 이전 여부</TBD> 확인 후 이 방침에 기재합니다.
        </p>
      </section>

      <section className={body}>
        <h2 className={h2}>6. 개인정보의 파기 절차 및 방법</h2>
        <p>보유 기간이 지나거나 처리 목적이 달성된 개인정보는 지체 없이 파기합니다. 전자적 파일은 복구할 수 없는 방법으로 삭제하고, 종이 문서는 분쇄하거나 소각합니다.</p>
      </section>

      <section className={body}>
        <h2 className={h2}>7. 정보주체의 권리·의무 및 행사 방법</h2>
        <p>정보주체는 회사에 대해 언제든지 개인정보 열람, 정정·삭제, 처리정지 및 동의 철회를 요구할 수 있습니다. 권리 행사는 아래 개인정보 보호책임자에게 서면 또는 이메일로 하실 수 있으며, 회사는 지체 없이 조치합니다.</p>
      </section>

      <section className={body}>
        <h2 className={h2}>8. 개인정보의 안전성 확보 조치</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>관리적 조치: 개인정보 취급자 최소화 및 교육</li>
          <li>기술적 조치: 접근 권한 관리, 전송 구간 암호화(HTTPS), 보안 업데이트</li>
          <li>물리적 조치: 클라우드 사업자의 보안 인증 데이터센터 이용</li>
        </ul>
      </section>

      <section className={body}>
        <h2 className={h2}>9. 자동 수집 장치(쿠키)의 설치·운영 및 거부</h2>
        <p>회사 홈페이지는 방문자를 식별하거나 맞춤형 광고를 제공하기 위한 쿠키를 사용하지 않습니다. 향후 이용 통계 분석 도구를 도입하는 경우 이 방침을 통해 미리 안내합니다.</p>
      </section>

      <section className={body}>
        <h2 className={h2}>10. 개인정보 보호책임자</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>개인정보 보호책임자: {officer}</li>
          <li>이메일: {SITE.contactEmail}</li>
          {SITE.phone && <li>전화: {SITE.phone}</li>}
        </ul>
      </section>

      <section className={body}>
        <h2 className={h2}>11. 권익침해 구제 방법</h2>
        <p>개인정보 침해에 대한 피해 구제, 상담 등은 아래 기관에 문의하실 수 있습니다.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>개인정보분쟁조정위원회: (국번없이) 1833-6972 (www.kopico.go.kr)</li>
          <li>개인정보침해신고센터: (국번없이) 118 (privacy.kisa.or.kr)</li>
          <li>대검찰청: (국번없이) 1301 (www.spo.go.kr)</li>
          <li>경찰청: (국번없이) 182 (ecrm.police.go.kr)</li>
        </ul>
      </section>

      <section className={body}>
        <h2 className={h2}>12. 개인정보처리방침의 변경</h2>
        <p>이 개인정보처리방침은 {SITE.privacyEffectiveDate}부터 적용됩니다. 내용이 바뀌는 경우 시행 7일 전부터 홈페이지를 통해 알려 드립니다.</p>
      </section>
    </article>
  );
};

// 영문 요약본. 법적 효력은 한국어 원문에 있습니다.
const PrivacyEn = ({ isDarkMode }) => {
  const h2 = `text-xl font-bold pt-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`;
  const body = `space-y-3 text-[15px] leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`;
  return (
    <article className="tab-page max-w-3xl mx-auto space-y-4" aria-labelledby="privacy-page-title">
      <h1 id="privacy-page-title" className={`text-3xl md:text-4xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
        Privacy Policy (English summary)
      </h1>
      <p className={`${body} rounded-xl border px-4 py-3 ${isDarkMode ? 'border-gray-800 bg-gray-900/50' : 'border-gray-200 bg-gray-50'}`}>
        This is an English summary for convenience. The{' '}
        <Link to="/privacy" lang="ko" className="text-blue-600 underline">
          Korean privacy policy (개인정보처리방침)
        </Link>{' '}
        is the official version and prevails in case of any difference.
      </p>
      <section className={body}>
        <h2 className={h2}>1. Purpose</h2>
        <p>{SITE.nameEn} ({SITE.legalName}) processes personal information only to receive, review and reply to adoption and partnership inquiries made through this website.</p>
      </section>
      <section className={body}>
        <h2 className={h2}>2. Information we process</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Inquiries (required): organization, name, email, message</li>
          <li>Inquiries (optional): phone number</li>
          <li>Generated automatically: access time, IP address and browser information in server logs</li>
        </ul>
      </section>
      <section className={body}>
        <h2 className={h2}>3. Retention</h2>
        <p>Inquiry information is kept for one year after the inquiry is resolved and then deleted, unless a longer period is required by law.</p>
      </section>
      <section className={body}>
        <h2 className={h2}>4. Sharing and hosting</h2>
        <p>We do not provide personal information to third parties except as permitted under Korea’s Personal Information Protection Act. The website runs on Amazon Web Services (Seoul region).</p>
      </section>
      <section className={body}>
        <h2 className={h2}>5. Your rights</h2>
        <p>You may request access, correction, deletion or suspension of processing of your personal information, or withdraw consent, at any time by emailing us.</p>
      </section>
      <section className={body}>
        <h2 className={h2}>6. Cookies</h2>
        <p>This website does not use cookies to identify visitors or serve targeted advertising.</p>
      </section>
      <section className={body}>
        <h2 className={h2}>7. Contact</h2>
        <p>
          Email:{' '}
          <a href={`mailto:${SITE.contactEmail}`} className="text-blue-600 underline">
            {SITE.contactEmail}
          </a>
        </p>
        <p>Effective date: {SITE.privacyEffectiveDate}</p>
      </section>
    </article>
  );
};

// 일본어 요약본. 법적 효력은 한국어 원문에 있습니다.
const PrivacyJa = ({ isDarkMode }) => {
  const h2 = `text-xl font-bold pt-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`;
  const body = `space-y-3 text-[15px] leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`;
  return (
    <article className="tab-page max-w-3xl mx-auto space-y-4" aria-labelledby="privacy-page-title">
      <h1 id="privacy-page-title" className={`text-3xl md:text-4xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
        個人情報処理方針（日本語要約）
      </h1>
      <p className={`${body} rounded-xl border px-4 py-3 ${isDarkMode ? 'border-gray-800 bg-gray-900/50' : 'border-gray-200 bg-gray-50'}`}>
        本ページはご参考のための日本語要約です。正式な内容は{' '}
        <Link to="/privacy" lang="ko" className="text-blue-600 underline">
          韓国語の個人情報処理方針（개인정보처리방침）
        </Link>{' '}
        であり、内容に相違がある場合は韓国語の原文が優先されます。
      </p>
      <section className={body}>
        <h2 className={h2}>1. 処理の目的</h2>
        <p>{SITE.nameEn}（{SITE.legalName}）は、本Webサイトを通じた導入・協業のお問い合わせの受付、確認およびご回答の目的に限り、個人情報を処理します。</p>
      </section>
      <section className={body}>
        <h2 className={h2}>2. 処理する個人情報</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>お問い合わせ（必須）：機関・会社名、氏名、メールアドレス、お問い合わせ内容</li>
          <li>お問い合わせ（任意）：電話番号</li>
          <li>自動的に生成される情報：サーバーログ上のアクセス日時、IPアドレス、ブラウザ情報</li>
        </ul>
      </section>
      <section className={body}>
        <h2 className={h2}>3. 保有期間</h2>
        <p>お問い合わせ情報は、対応完了後1年間保管したのち削除します。ただし、法令により保存が必要な場合はその期間保管します。</p>
      </section>
      <section className={body}>
        <h2 className={h2}>4. 第三者提供とホスティング</h2>
        <p>韓国の個人情報保護法で認められる場合を除き、個人情報を第三者に提供することはありません。本Webサイトは Amazon Web Services（ソウルリージョン）上で運用しています。</p>
      </section>
      <section className={body}>
        <h2 className={h2}>5. ご本人の権利</h2>
        <p>ご自身の個人情報の閲覧、訂正、削除、処理停止の請求や同意の撤回は、メールにていつでもご依頼いただけます。</p>
      </section>
      <section className={body}>
        <h2 className={h2}>6. Cookie について</h2>
        <p>本Webサイトでは、訪問者の識別やターゲティング広告を目的とした Cookie は使用していません。</p>
      </section>
      <section className={body}>
        <h2 className={h2}>7. お問い合わせ窓口</h2>
        <p>
          メール：{' '}
          <a href={`mailto:${SITE.contactEmail}`} className="text-blue-600 underline">
            {SITE.contactEmail}
          </a>
        </p>
        <p>施行日：{SITE.privacyEffectiveDate}</p>
      </section>
    </article>
  );
};

const Privacy = (props) => {
  const { lang } = useLang();
  if (lang === 'en') return <PrivacyEn {...props} />;
  if (lang === 'ja') return <PrivacyJa {...props} />;
  return <PrivacyKo {...props} />;
};

export default Privacy;
