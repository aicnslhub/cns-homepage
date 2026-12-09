import { NotFoundIllust } from '../components/illustrations';
import { PrimaryLink, SecondaryLink } from '../components/ui';

const NotFound = ({ isDarkMode }) => (
  <div className="tab-page max-w-xl mx-auto text-center space-y-6 py-8">
    <NotFoundIllust dark={isDarkMode} className="w-full max-w-sm mx-auto h-auto" />
    <h1 className={`text-2xl md:text-3xl font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>페이지를 찾을 수 없습니다</h1>
    <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>주소가 바뀌었거나 삭제된 페이지일 수 있습니다.</p>
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <PrimaryLink to="/">홈으로 가기</PrimaryLink>
      <SecondaryLink to="/inquiry" isDarkMode={isDarkMode}>문의하기</SecondaryLink>
    </div>
  </div>
);

export default NotFound;
