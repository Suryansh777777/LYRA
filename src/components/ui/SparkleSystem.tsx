'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';
import styles from './SparkleSystem.module.css';

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

interface SparkleSystemProps {
  children: ReactNode;
  maxSparkles?: number;
  className?: string;
}

export default function SparkleSystem({ 
  children, 
  maxSparkles = 3,
  className = '' 
}: SparkleSystemProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const sparkleIdRef = useRef(0);
  
  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);
  
  // Intersection observer to only animate when visible
  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    
    observer.observe(containerRef.current);
    
    return () => observer.disconnect();
  }, [prefersReducedMotion]);
  
  // Generate sparkles when visible
  useEffect(() => {
    if (!isVisible || prefersReducedMotion) return;
    
    const generateSparkle = (): Sparkle => {
      sparkleIdRef.current += 1;
      return {
        id: sparkleIdRef.current,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 2, // 2-5px
        duration: Math.random() * 300 + 400, // 400-700ms
        delay: Math.random() * 200,
      };
    };
    
    const addSparkle = () => {
      setSparkles(prev => {
        if (prev.length >= maxSparkles) {
          return [...prev.slice(1), generateSparkle()];
        }
        return [...prev, generateSparkle()];
      });
    };
    
    // Generate sparkles at random intervals
    const intervalId = setInterval(() => {
      if (Math.random() > 0.3) { // 70% chance to add sparkle
        addSparkle();
      }
    }, 800);
    
    return () => clearInterval(intervalId);
  }, [isVisible, maxSparkles, prefersReducedMotion]);
  
  // Remove expired sparkles
  useEffect(() => {
    if (sparkles.length === 0) return;
    
    const timeoutId = setTimeout(() => {
      setSparkles(prev => prev.slice(1));
    }, 800);
    
    return () => clearTimeout(timeoutId);
  }, [sparkles]);
  
  return (
    <div ref={containerRef} className={`${styles.container} ${className}`}>
      {children}
      {!prefersReducedMotion && sparkles.map(sparkle => (
        <span
          key={sparkle.id}
          className={styles.sparkle}
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            animationDuration: `${sparkle.duration}ms`,
            animationDelay: `${sparkle.delay}ms`,
          }}
        />
      ))}
    </div>
  );
}
