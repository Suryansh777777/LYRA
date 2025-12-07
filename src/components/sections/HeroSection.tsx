'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './HeroSection.module.css';
import DiamondDust from './DiamondDust';
import HeroProduct3D from './HeroProduct3D';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lightLineRef = useRef<HTMLDivElement>(null);
  const lightBoxRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  
  useEffect(() => {
    const section = sectionRef.current;
    const lightLine = lightLineRef.current;
    const lightBox = lightBoxRef.current;
    const product = productRef.current;
    const brand = brandRef.current;
    
    if (!section || !lightLine || !lightBox || !product || !brand) return;
    
    // Create GSAP timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        pin: true,
        onUpdate: (self) => {
          if (self.progress > 0.3) {
            setIsRevealed(true);
          }
        },
      },
    });
    
    // Animation sequence
    tl
      // Light line appears
      .fromTo(lightLine, 
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.3 }
      )
      // Light box opens vertically
      .fromTo(lightBox,
        { scaleY: 0, opacity: 0 },
        { scaleY: 1, opacity: 1, duration: 0.4 },
        '-=0.1'
      )
      // Product reveals
      .fromTo(product,
        { opacity: 0, scale: 0.9, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.3 },
        '-=0.2'
      )
      // Brand name fades in
      .fromTo(brand,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.3 },
        '-=0.1'
      );
    
    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);
  
  return (
    <section ref={sectionRef} className={styles.hero}>
      {/* Pure darkness background */}
      <div className={styles.darkness} />
      
      {/* Light line - horizontal */}
      <div ref={lightLineRef} className={styles.lightLine} />
      
      {/* Light box - opens like jewellery box lid */}
      <div ref={lightBoxRef} className={styles.lightBox}>
        <div className={styles.lightGlow} />
      </div>
      
      {/* Hero product */}
      <div ref={productRef} className={styles.productContainer} data-cursor="product">
        <HeroProduct3D />
      </div>
      
      {/* Brand name */}
      <div ref={brandRef} className={styles.brand}>
        <h1 className={styles.brandName}>
          <span className={styles.shimmer}>LUMINA</span>
        </h1>
        <p className={styles.tagline}>Heritage Fine Jewellery</p>
      </div>
      
      {/* Diamond dust particles */}
      {isRevealed && <DiamondDust />}
      
      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <span className={styles.scrollText}>Scroll to Discover</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
