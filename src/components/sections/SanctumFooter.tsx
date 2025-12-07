'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './SanctumFooter.module.css';

const locations = ['Paris', 'London', 'Dubai', 'New York'];

const socialLinks = [
  { name: 'Instagram', href: '#' },
  { name: 'Pinterest', href: '#' },
  { name: 'LinkedIn', href: '#' },
];

export default function SanctumFooter() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  
  // Check if atelier is open (9 AM - 7 PM in user's timezone)
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const hours = now.getHours();
      const isWeekday = now.getDay() >= 1 && now.getDay() <= 5;
      setIsOpen(isWeekday && hours >= 9 && hours < 19);
      setCurrentTime(now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }));
    };
    
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <footer className={styles.sanctum}>
      {/* Background gradient */}
      <div className={styles.gradient} />
      
      {/* Rotating logo */}
      <div className={styles.logoContainer}>
        <motion.div
          className={styles.logo}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          <svg viewBox="0 0 100 100" className={styles.logoSvg}>
            <defs>
              <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#B76E79" />
                <stop offset="50%" stopColor="#D4AF6A" />
                <stop offset="100%" stopColor="#B76E79" />
              </linearGradient>
            </defs>
            {/* Simplified diamond/light mark */}
            <path
              d="M50 10 L90 50 L50 90 L10 50 Z"
              fill="none"
              stroke="url(#logoGradient)"
              strokeWidth="1"
            />
            <circle cx="50" cy="50" r="15" fill="none" stroke="url(#logoGradient)" strokeWidth="0.5" />
            <line x1="50" y1="35" x2="50" y2="15" stroke="url(#logoGradient)" strokeWidth="0.5" />
            <line x1="50" y1="65" x2="50" y2="85" stroke="url(#logoGradient)" strokeWidth="0.5" />
            <line x1="35" y1="50" x2="15" y2="50" stroke="url(#logoGradient)" strokeWidth="0.5" />
            <line x1="65" y1="50" x2="85" y2="50" stroke="url(#logoGradient)" strokeWidth="0.5" />
          </svg>
        </motion.div>
      </div>
      
      {/* Main CTA */}
      <div className={styles.ctaContainer}>
        <button className={`${styles.mainCta} btn-glow`} data-cursor="cta">
          <span className={styles.ctaText}>Request a Private Consultation</span>
          <span className={styles.ctaFill} />
        </button>
      </div>
      
      {/* Locations */}
      <div className={styles.locations}>
        {locations.map((location, index) => (
          <span key={location} className={styles.location}>
            {location}
            {index < locations.length - 1 && <span className={styles.dot}>•</span>}
          </span>
        ))}
      </div>
      
      {/* Status and social */}
      <div className={styles.bottomRow}>
        {/* Atelier status */}
        <div className={styles.status}>
          <span className={`${styles.statusDot} ${isOpen ? styles.open : styles.closed}`} />
          <span className={styles.statusText}>
            {isOpen ? 'Atelier Open' : 'Atelier Closed'}
          </span>
          <span className={styles.time}>{currentTime}</span>
        </div>
        
        {/* Social icons */}
        <div className={styles.social}>
          {socialLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className={styles.socialLink}
              aria-label={link.name}
            >
              <span className={styles.diamond}>◆</span>
            </a>
          ))}
        </div>
      </div>
      
      {/* Copyright */}
      <div className={styles.copyright}>
        <p>© 2024 LUMINA. All rights reserved.</p>
        <p className={styles.tagline}>Heritage Fine Jewellery Since MCMXXIII</p>
      </div>
    </footer>
  );
}
