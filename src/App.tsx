import { useState } from 'react';
import { GalleryCategory, ServiceItem } from './config/boutiqueConfig';
import { AariSpotlightSection } from './components/AariSpotlightSection';
import { BookingContactSection } from './components/BookingContactSection';
import { CustomCursor } from './components/CustomCursor';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstagramStripSection } from './components/InstagramStripSection';
import { LookbookSection } from './components/LookbookSection';
import { OccasionStripSection } from './components/OccasionStripSection';
import {
  OutfitConfigState,
  OutfitConfiguratorSection,
} from './components/OutfitConfiguratorSection';
import { Preloader } from './components/Preloader';
import { ProcessTimelineSection } from './components/ProcessTimelineSection';
import { SareeConversionSection } from './components/SareeConversionSection';
import { ScrollProgressAndThread } from './components/ScrollProgressAndThread';
import { SectionDivider, SectionReveal } from './components/SectionTransitions';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseAndTestimonials } from './components/WhyChooseAndTestimonials';
import { useScrollTheme } from './utils/scrollTheme';

export default function App() {
  const { headerIvoryRatio, pageBackdrop } = useScrollTheme();

  const [galleryCategory, setGalleryCategory] = useState<GalleryCategory>('All');
  const [configState, setConfigState] = useState<OutfitConfigState>({
    outfitType: 'Bridal Blouse',
    occasion: 'Wedding',
    paletteId: 'peacock',
    workStyle: 'Deep Zardosi',
  });
  const [bookingPrefill, setBookingPrefill] = useState<{
    outfit?: string;
    note?: string;
  }>({});

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectService = (service: ServiceItem) => {
    setConfigState((prev) => ({
      ...prev,
      outfitType: service.configuratorType,
    }));
    scrollTo('#design-outfit');
  };

  const handleSelectOccasion = (category: GalleryCategory) => {
    setGalleryCategory(category);
    scrollTo('#gallery');
  };

  const handleEnquireBooking = (outfit: string, note: string) => {
    setBookingPrefill({ outfit, note });
    scrollTo('#contact');
  };

  return (
    <div
      style={{ backgroundColor: pageBackdrop }}
      className="relative min-h-screen text-[#F6EFE3] transition-colors duration-300"
    >
      {/* Preloader & Custom Desktop Cursor + Scroll Thread */}
      <Preloader />
      <CustomCursor />
      <ScrollProgressAndThread />

      {/* Top Announcement & Adaptive Sticky Navigation */}
      <Header ivoryRatio={headerIvoryRatio} />

      {/* Main Single-Page Editorial Journey with Seamless Multi-Stop Transitions */}
      <main>
        <HeroSection
          onBookClick={() => scrollTo('#contact')}
          onViewWorkClick={() => scrollTo('#gallery')}
        />

        {/* Hero (dark) -> Services (ivory): Jharokha Arch Divider */}
        <SectionDivider variant="arch" direction="dark-to-ivory" />

        <SectionReveal>
          <ServicesSection onSelectService={handleSelectService} />
        </SectionReveal>

        {/* Services (ivory) -> Aari Spotlight (dark): Gradient Blend + Self-Drawing Gold Thread */}
        <SectionDivider variant="gradient-thread" direction="ivory-to-dark" />

        <SectionReveal>
          <AariSpotlightSection
            onEnquireAari={() =>
              handleEnquireBooking(
                'Bridal Blouse',
                'Interested in custom Aari / Zardosi hand embroidery consultation.'
              )
            }
          />
        </SectionReveal>

        {/* Aari (dark) -> Saree Conversion (ivory): Soft Mughal Wave Divider */}
        <SectionDivider variant="wave" direction="dark-to-ivory" />

        <SectionReveal>
          <SareeConversionSection
            onEnquireConversion={(exampleTitle) =>
              handleEnquireBooking(
                'Saree Conversion',
                `Interested in converting an heirloom saree (${exampleTitle}).`
              )
            }
          />
        </SectionReveal>

        {/* Saree Conversion (ivory) -> Gallery (dark): Multi-Stop Gradient Blend */}
        <SectionDivider variant="gradient" direction="ivory-to-dark" />

        <LookbookSection
          activeCategory={galleryCategory}
          onCategoryChange={setGalleryCategory}
          onEnquireDesign={(designTitle) =>
            handleEnquireBooking(
              'Bridal Blouse',
              `Enquiring about lookbook design: "${designTitle}".`
            )
          }
        />

        {/* Gallery (dark) -> Occasions (ivory): Jharokha Arch Divider */}
        <SectionDivider variant="arch" direction="dark-to-ivory" />

        <SectionReveal>
          <OccasionStripSection onSelectOccasion={handleSelectOccasion} />
        </SectionReveal>

        {/* Occasions (ivory) -> Process (dark): Multi-Stop Gradient Blend */}
        <SectionDivider variant="gradient" direction="ivory-to-dark" />

        <SectionReveal>
          <ProcessTimelineSection />
        </SectionReveal>

        {/* Process (dark) -> Configurator (ivory): Multi-Stop Gradient Blend */}
        <SectionDivider variant="gradient" direction="dark-to-ivory" />

        <SectionReveal>
          <OutfitConfiguratorSection
            config={configState}
            onChange={setConfigState}
            onUseInForm={(summary, outfitType) =>
              handleEnquireBooking(outfitType, `Configured brief: ${summary}`)
            }
          />
        </SectionReveal>

        {/* Configurator (ivory) -> Why Choose Us (dark): Multi-Stop Gradient Blend */}
        <SectionDivider variant="gradient" direction="ivory-to-dark" />

        <SectionReveal>
          <WhyChooseAndTestimonials />
        </SectionReveal>

        {/* Testimonials (ivory) -> Instagram Strip (dark): Multi-Stop Gradient Blend */}
        <SectionDivider variant="gradient" direction="ivory-to-dark" />

        <SectionReveal>
          <InstagramStripSection />
        </SectionReveal>

        {/* Instagram Strip (dark) -> Contact (ivory): Multi-Stop Gradient Blend */}
        <SectionDivider variant="gradient" direction="dark-to-ivory" />

        <SectionReveal>
          <BookingContactSection
            prefillOutfit={bookingPrefill.outfit}
            prefillNote={bookingPrefill.note}
          />
        </SectionReveal>

        {/* Contact (ivory) -> Footer (deepest teal): Gradient Blend + Gold Thread Divider */}
        <SectionDivider variant="gradient-thread" direction="ivory-to-footer" />
      </main>

      <Footer />

      <FloatingActions onBookClick={() => scrollTo('#contact')} />
    </div>
  );
}
