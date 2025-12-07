'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './ImageReveal.module.css';

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function ImageReveal({ 
  children, 
  className = '',
  delay = 0 
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
  }, []);
  
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }
  
  return (
    <div ref={containerRef} className={`${styles.container} ${className}`}>
      {/* Content with brightness animation */}
      <motion.div
        className={styles.content}
        initial={{ filter: 'brightness(0.3)' }}
        animate={isInView ? { filter: 'brightness(1)' } : { filter: 'brightness(0.3)' }}
        transition={{ duration: 0.8, delay: delay + 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
      
      {/* Shutter overlay */}
      <motion.div
        className={styles.shutter}
        initial={{ scaleX: 1 }}
        animate={isInView ? { scaleX: 0 } : { scaleX: 1 }}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}
