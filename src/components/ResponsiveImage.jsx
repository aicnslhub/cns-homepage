// 반응형 WebP 이미지: 화면 폭에 맞는 크기만 내려받고, 기본은 지연 로딩합니다.
const ResponsiveImage = ({ image, alt, sizes, className = '', priority = false }) => (
  <img
    src={image.src}
    srcSet={image.srcSet}
    sizes={sizes}
    width={image.width}
    height={image.height}
    alt={alt}
    loading={priority ? 'eager' : 'lazy'}
    decoding={priority ? 'sync' : 'async'}
    fetchPriority={priority ? 'high' : 'auto'}
    className={className}
  />
);

export default ResponsiveImage;
