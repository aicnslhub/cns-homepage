import logoDark from '../assets/img/logo-dark.webp';
import logoLight from '../assets/img/logo-light.webp';

import hero640 from '../assets/img/hero-counseling-640.webp';
import hero1024 from '../assets/img/hero-counseling-1024.webp';
import hero1600 from '../assets/img/hero-counseling-1600.webp';
import hero2400 from '../assets/img/hero-counseling-2400.webp';

import arch640 from '../assets/img/architecture-640.webp';
import arch1024 from '../assets/img/architecture-1024.webp';
import arch1600 from '../assets/img/architecture-1600.webp';

import care640 from '../assets/img/care-network-640.webp';
import care1024 from '../assets/img/care-network-1024.webp';
import care1600 from '../assets/img/care-network-1600.webp';

import team640 from '../assets/img/team-640.webp';
import team1024 from '../assets/img/team-1024.webp';
import team1600 from '../assets/img/team-1600.webp';

// 원본 PNG(src/image/*.png, 각 약 7.8MB)는 보존하고, 화면에는 WebP 다중 해상도만 사용합니다.
const set = (list, ratio) => ({
  src: list[1][0],
  srcSet: list.map(([u, w]) => `${u} ${w}w`).join(', '),
  width: list[list.length - 1][1],
  height: Math.round(list[list.length - 1][1] / ratio),
});

export const IMAGES = {
  logoBlack: logoDark,
  logoWhite: logoLight,
  hero: set([[hero640, 640], [hero1024, 1024], [hero1600, 1600], [hero2400, 2400]], 3008 / 1408),
  architecture: set([[arch640, 640], [arch1024, 1024], [arch1600, 1600]], 2816 / 1536),
  careNetwork: set([[care640, 640], [care1024, 1024], [care1600, 1600]], 2528 / 1696),
  team: set([[team640, 640], [team1024, 1024], [team1600, 1600]], 2660 / 1600),
};
