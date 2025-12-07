'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CollectionCard from './CollectionCard';
import styles from './CollectionsSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const collections = [
  {
    id: 1,
    name: 'Bridal',
    year: 'MCMXLVIII',
    image: '/collections/bridal.jpg',
    description: 'Eternal promises, captured in light',
  },
  {
    id: 2,
    name: 'Heritage',
    year: 'MCMXXIII',
    image: '/collections/heritage.jpg',
    description: 'A century of timeless elegance',
  },
  {
    id: 3,
    name: 'Modern',
    year: 'MMXV',
    image: '/collections/modern.jpg',
    description: 'Contemporary artistry, classic soul',
  },
  {
    id: 4,
    name: 'Bespoke',
    year: 'MMXX',
    image: '/collections/bespoke.jpg',
    description: 'Your vision, our craftsmanship',
  },
  {
    id: 5,
    name: 'Limited Editions',
    year: 'MMXXIV',
    image: '/collections/limited.jpg',
    description: 'Rare treasures for the discerning',
  },
];

export default function CollectionsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;
    
    // Calculate scroll distance
    const scrollDistance = container.scrollWidth - window.innerWidth;
    
    // Horizontal scroll animation
    const tl = gsap.to(container, {
      x: -scrollDistance,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${scrollDistance}`,
        scrub: 1.5,
        pin: true,
        anticipatePin: 1,
      },
    });
    
    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);
  
  return (
    <section ref={sectionRef} className={styles.collections}>
      {/* Section header */}
      <div className={styles.header}>
        <span className={styles.label}>The Collections</span>
        <div className={styles.hairline} />
      </div>
      
      {/* Horizontal scroll container */}
      <div ref={containerRef} className={styles.container}>
        {collections.map((collection, index) => (
          <CollectionCard
            key={collection.id}
            {...collection}
            index={index}
          />
        ))}
      </div>
      
      {/* Scroll hint */}
      <div className={styles.scrollHint}>
        <span>Scroll to explore</span>
        <div className={styles.arrow}>→</div>
      </div>
    </section>
  );
}
