import ImageGallery from '../ImageGallery';
import img1 from '@assets/IMG-20251111-WA0004_1763279279521.jpg';
import img2 from '@assets/IMG-20251111-WA0005_1763279279521.jpg';
import img3 from '@assets/IMG-20251111-WA0006_1763279279522.jpg';

export default function ImageGalleryExample() {
  const images = [img1, img2, img3];
  return <ImageGallery title="Majestic Horses" images={images} />;
}
