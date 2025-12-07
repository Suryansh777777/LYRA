'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './LegacySection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function LegacySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<SVGSVGElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
  }, []);
  
  useEffect(() => {
    if (prefersReducedMotion) return;
    
    const section = sectionRef.current;
    const svg = textRef.current;
    if (!section || !svg) return;
    
    const paths = svg.querySelectorAll('path, text');
    
    // Set initial state
    paths.forEach(path => {
      const length = (path as SVGGeometryElement).getTotalLength?.() || 1000;
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
        fill: 'transparent',
      });
    });
    
    // Create scroll animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top center',
        end: 'center center',
        scrub: 1.5,
      },
    });
    
    paths.forEach((path, i) => {
      const length = (path as SVGGeometryElement).getTotalLength?.() || 1000;
      tl.to(path, {
        strokeDashoffset: 0,
        duration: 1,
        ease: 'none',
      }, i * 0.1);
      
      // Fill in after stroke
      tl.to(path, {
        fill: 'var(--champagne-gold)',
        duration: 0.5,
      }, `-=0.3`);
    });
    
    return () => {
      tl.kill();
    };
  }, [prefersReducedMotion]);
  
  return (
    <section ref={sectionRef} className={styles.legacy}>
      <div className={styles.container}>
        {prefersReducedMotion ? (
          <h2 className={styles.fallbackText}>
            We don&apos;t craft jewellery.
            <br />
            We capture moments in <em>light</em>.
          </h2>
        ) : (
          <svg
            ref={textRef}
            className={styles.svg}
            viewBox="0 0 800 200"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D4AF6A" />
                <stop offset="50%" stopColor="#F5E6C8" />
                <stop offset="100%" stopColor="#D4AF6A" />
              </linearGradient>
            </defs>
            
            {/* First line */}
            <text
              x="400"
              y="80"
              textAnchor="middle"
              className={styles.svgText}
              stroke="url(#goldGradient)"
              strokeWidth="0.5"
            >
              We don&apos;t craft jewellery.
            </text>
            
            {/* Second line */}
            <text
              x="400"
              y="150"
              textAnchor="middle"
              className={styles.svgText}
              stroke="url(#goldGradient)"
              strokeWidth="0.5"
            >
              We capture moments in 
              <tspan className={styles.italic}> light</tspan>.
            </text>
          </svg>
        )}
        
        {/* Sparkle at period */}
        <div className={styles.sparkle} />
      </div>
    </section>
  );
}
