import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import ImageGallery from "@/components/ImageGallery";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

import heroImg1 from "@assets/IMG-20251111-WA0004_1763279279521.jpg";
import heroImg2 from "@assets/IMG-20251111-WA0006_1763279279522.jpg";
import heroImg3 from "@assets/IMG-20251111-WA0009_1763279279524.jpg";
import heroImg4 from "@assets/IMG-20251111-WA0013_1763279279524.jpg";

import horse1 from "@assets/IMG-20251111-WA0004_1763279279521.jpg";
import horse2 from "@assets/IMG-20251111-WA0005_1763279279521.jpg";
import horse3 from "@assets/IMG-20251111-WA0006_1763279279522.jpg";
import horse4 from "@assets/IMG-20251111-WA0009_1763279279524.jpg";
import horse5 from "@assets/IMG-20251111-WA0013_1763279279524.jpg";
import horse6 from "@assets/IMG-20251111-WA0014_1763279279525.jpg";
import horse7 from "@assets/IMG-20251111-WA0015_1763279279525.jpg";
import horse8 from "@assets/IMG-20251116-WA0007_1763279279527.jpg";
import horse9 from "@assets/IMG-20251116-WA0008_1763279279527.jpg";
import horse10 from "@assets/IMG-20251116-WA0009_1763279279528.jpg";

import sword1 from "@assets/IMG-20251111-WA0007_1763279279523.jpg";
import sword2 from "@assets/IMG-20251111-WA0008_1763279279523.jpg";
import sword3 from "@assets/IMG-20251116-WA0006_1763279279526.jpg";

export default function Home() {
  const heroImages = [heroImg1, heroImg2, heroImg3, heroImg4];
  const horseImages = [horse1, horse2, horse3, horse4, horse5, horse6, horse7, horse8, horse9, horse10];
  const swordImages = [sword1, sword2, sword3];

  return (
    <div className="min-h-screen">
      <Header />
      <HeroSlider images={heroImages} />

      <section className="py-20 md:py-24 bg-muted/20 rajasthani-pattern">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rotate-45 bg-primary" />
                <div className="h-[2px] w-12 md:w-16 bg-gradient-to-r from-primary to-accent" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent px-4">
                Heritage & Tradition
              </h2>
              <div className="flex items-center gap-2">
                <div className="h-[2px] w-12 md:w-16 bg-gradient-to-l from-primary to-accent" />
                <div className="w-2 h-2 rotate-45 bg-primary" />
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-1 h-1 rounded-full bg-accent" />
              <div className="h-[1px] w-8 bg-gradient-to-r from-accent to-transparent" />
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <div className="h-[1px] w-8 bg-gradient-to-l from-accent to-transparent" />
              <div className="w-1 h-1 rounded-full bg-accent" />
            </div>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-medium">
              Vintage Vista celebrates the magnificent heritage of Rajasthan, showcasing our
              prized collection of majestic horses and royal Rajasthani swords. Each piece
              tells a story of valor, tradition, and the timeless culture of Rajasthan.
            </p>
          </div>
        </div>
      </section>

      <ImageGallery title="Majestic Horses" images={horseImages} id="gallery" />
      <ImageGallery title="Royal Swords of Rajasthan" images={swordImages} id="swords" />
      <ContactSection />
      <Footer />
    </div>
  );
}