import HeroSlider from '../HeroSlider';
import img1 from '@assets/IMG-20251111-WA0004_1763279279521.jpg';
import img2 from '@assets/IMG-20251111-WA0006_1763279279522.jpg';
import img3 from '@assets/IMG-20251111-WA0009_1763279279524.jpg';
import img4 from '@assets/IMG-20251111-WA0013_1763279279524.jpg';

export default function HeroSliderExample() {
  const images = [img1, img2, img3, img4];
  return <HeroSlider images={images} />;
}
