import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { GamingZoneSection } from './components/GamingZoneSection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07070a] text-[#f5f5f7]">
        <Navbar />
        <main>
          <Hero />
          <ExperienceSection />
          <GamingZoneSection />
          <MenuSection />
          <GallerySection />
          <ReviewsSection />
          <LocationSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
