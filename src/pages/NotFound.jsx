import { NotFoundIllust } from '../components/illustrations';
import { PrimaryLink, SecondaryLink } from '../components/ui';
import { useLang } from '../i18n';

const COPY = {
  ko: { title: '페이지를 찾을 수 없습니다', desc: '주소가 바뀌었거나 삭제된 페이지일 수 있습니다.', home: '홈으로 가기', contact: '문의하기' },
  en: { title: 'Page not found', desc: 'The address may have changed, or the page may have been removed.', home: 'Go to home', contact: 'Contact us' },
  ja: { title: 'ページが見つかりません', desc: 'アドレスが変更されたか、ページが削除された可能性があります。', home: 'ホームへ戻る', contact: 'お問い合わせ' },
};

const NotFound = ({ isDarkMode }) => {
  const { lang, L } = useLang();
  const c = COPY[lang];
  return (
    <div className="tab-page max-w-xl mx-auto text-center space-y-6 py-8">
      <NotFoundIllust dark={isDarkMode} className="w-full max-w-sm mx-auto h-auto" />
      <h1 className={`text-2xl md:text-3xl font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{c.title}</h1>
      <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>{c.desc}</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <PrimaryLink to={L('/')}>{c.home}</PrimaryLink>
        <SecondaryLink to={L('/inquiry')} isDarkMode={isDarkMode}>{c.contact}</SecondaryLink>
      </div>
    </div>
  );
};

export default NotFound;
