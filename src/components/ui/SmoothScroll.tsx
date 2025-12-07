'use client';

import { useEffect, useRef, ReactNode } from 'react';
import Lenis from '@studio-freight/lenis';

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);
  
  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      return; // Don't initialize Lenis if user prefers reduced motion
    }
    
    // Initialize Lenis with heavy, luxurious dampening
    lenisRef.current = new Lenis({
      duration: 1.4, // Heavy, deliberate scroll feel
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential ease-out
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });
    
    // RAF loop for Lenis
    function raf(time: number) {
      lenisRef.current?.raf(time);
      requestAnimationFrame(raf);
    }
    
    requestAnimationFrame(raf);
    
    // Expose Lenis instance globally for GSAP ScrollTrigger integration
    (window as Window & { lenis?: Lenis }).lenis = lenisRef.current;
    
    return () => {
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);
  
  return <>{children}</>;
}
