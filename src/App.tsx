import { useCallback, useState } from 'react';
import { SmoothScroll, useSmoothScroll } from './components/SmoothScroll';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProperties } from './components/FeaturedProperties';
import { About } from './components/About';
import { PropertyShowcase } from './components/PropertyShowcase';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { VideoSection } from './components/VideoSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ParcelDetailModal } from './components/ParcelDetailModal';
import { SearchModal } from './components/SearchModal';
import { AerialTourModal } from './components/AerialTourModal';
import { LegalModal } from './components/LegalModal';
import type { LandCategory, LandParcel } from './utils/landCatalog';

function LuxonnExperience() {
  const { scrollTo } = useSmoothScroll();
  const [activeCategory, setActiveCategory] = useState<LandCategory | 'All'>('All');
  const [selectedParcel, setSelectedParcel] = useState<LandParcel | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const [contactPreset, setContactPreset] = useState<{
    landType?: string;
    location?: string;
    mode: 'inquiry' | 'visit';
    parcelName?: string;
  }>({ mode: 'inquiry' });

  const handleExploreCategory = useCallback(
    (category: LandCategory) => {
      setActiveCategory(category);
      scrollTo('#lands');
    },
    [scrollTo]
  );

  const handleBookSiteVisit = useCallback(() => {
    setContactPreset({ mode: 'visit' });
    scrollTo('#contact');
  }, [scrollTo]);

  const handleSelectService = useCallback(
    (landType: string) => {
      setContactPreset({ landType, mode: 'inquiry' });
      scrollTo('#contact');
    },
    [scrollTo]
  );

  const handleParcelInquiry = useCallback(
    (parcel: LandParcel, mode: 'inquiry' | 'visit') => {
      const landTypeMap: Record<LandCategory, string> = {
        Residential: 'Residential Land',
        Commercial: 'Commercial Land',
        Investment: 'Investment Land',
        Agricultural: 'Agricultural Land',
        Coastal: 'Coastal & Scenic Land',
      };
      setSelectedParcel(null);
      setContactPreset({
        landType: landTypeMap[parcel.category],
        location: parcel.location,
        mode,
        parcelName: parcel.name,
      });
      scrollTo('#contact');
    },
    [scrollTo]
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onBookSiteVisit={handleBookSiteVisit}
      />

      <main>
        <Hero
          onSelectParcel={setSelectedParcel}
          onBookSiteVisit={handleBookSiteVisit}
        />

        <FeaturedProperties
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectParcel={setSelectedParcel}
        />

        <About />

        <PropertyShowcase onExploreCategory={handleExploreCategory} />

        <Services onSelectService={handleSelectService} />

        <Testimonials />

        <VideoSection onOpenTour={() => setTourOpen(true)} />

        <Contact
          preselectedLandType={contactPreset.landType}
          preselectedLocation={contactPreset.location}
          initialMode={contactPreset.mode}
          preselectedParcelName={contactPreset.parcelName}
        />
      </main>

      <Footer
        onSelectCategory={handleExploreCategory}
        onBookSiteVisit={handleBookSiteVisit}
        onOpenLegal={setLegalDoc}
      />

      <ParcelDetailModal
        parcel={selectedParcel}
        onClose={() => setSelectedParcel(null)}
        onInquire={handleParcelInquiry}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectParcel={setSelectedParcel}
      />

      <AerialTourModal
        open={tourOpen}
        onClose={() => setTourOpen(false)}
        onBookTour={handleBookSiteVisit}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default function App() {
  return (
    <SmoothScroll>
      <LuxonnExperience />
    </SmoothScroll>
  );
}
