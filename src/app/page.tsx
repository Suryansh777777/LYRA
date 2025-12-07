'use client';

import { SmoothScroll, CustomCursor, ScrollProgress } from '@/components/ui';
import {
  HeroSection,
  LegacySection,
  CollectionsSection,
  AtelierSection,
  SignatureSection,
  BespokeSection,
  SanctumFooter,
} from '@/components/sections';

export default function Home() {
  return (
    <SmoothScroll>
      {/* Custom cursor */}
      <CustomCursor />
      
      {/* Scroll progress indicator */}
      <ScrollProgress />
      
      {/* Main content */}
      <main>
        {/* Section 1: Hero - The Vault Opens */}
        <HeroSection />
        
        {/* Section 2: The Legacy - Engraved Words */}
        <LegacySection />
        
        {/* Section 3: Collections - The Velvet Carousel */}
        <CollectionsSection />
        
        {/* Section 4: The Atelier - The Making */}
        <AtelierSection />
        
        {/* Section 5: Signature Pieces - Individual Reveal */}
        <SignatureSection />
        
        {/* Section 6: Bespoke Journey - Story Accordion */}
        <BespokeSection />
        
        {/* Section 7: The Sanctum - VIP Footer */}
        <SanctumFooter />
      </main>
    </SmoothScroll>
  );
}
