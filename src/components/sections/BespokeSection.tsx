'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './BespokeSection.module.css';

const stages = [
  {
    id: 1,
    name: 'Consultation',
    description: 'Begin with an intimate conversation. We listen to your story, your inspirations, your dreams. Every masterpiece starts with understanding.',
    videoPlaceholder: 'consultation',
  },
  {
    id: 2,
    name: 'Design',
    description: 'Our master designers translate your vision into detailed sketches and 3D renderings. You will see your piece come to life before a single tool touches metal.',
    videoPlaceholder: 'design',
  },
  {
    id: 3,
    name: 'Creation',
    description: 'Watch as our artisans transform precious materials into your unique treasure. Regular updates keep you connected to the journey.',
    videoPlaceholder: 'creation',
  },
  {
    id: 4,
    name: 'Presentation',
    description: 'The culmination of months of dedication. In our private salon, your bespoke piece is revealed—a moment as precious as the jewel itself.',
    videoPlaceholder: 'presentation',
  },
];

export default function BespokeSection() {
  const [expanded, setExpanded] = useState<number | null>(null);
  
  return (
    <section className={styles.bespoke}>
      {/* Header */}
      <div className={styles.header}>
        <span className={styles.label}>The Bespoke Journey</span>
        <h2 className={styles.title}>Your Story, Our Craft</h2>
        <p className={styles.subtitle}>
          Every bespoke creation is a collaboration between your vision and our century of expertise.
        </p>
      </div>
      
      {/* Accordion */}
      <div className={styles.accordion}>
        {stages.map((stage) => (
          <motion.div
            key={stage.id}
            className={styles.item}
            data-expanded={expanded === stage.id}
          >
            {/* Header - always visible */}
            <button
              className={styles.itemHeader}
              onClick={() => setExpanded(expanded === stage.id ? null : stage.id)}
              aria-expanded={expanded === stage.id}
            >
              <span className={styles.itemNumber}>0{stage.id}</span>
              <h3 className={styles.itemName}>{stage.name}</h3>
              <motion.span
                className={styles.itemIcon}
                animate={{ rotate: expanded === stage.id ? 45 : 0 }}
                transition={{ duration: 0.3 }}
              >
                +
              </motion.span>
            </button>
            
            {/* Hairline */}
            <div className={styles.hairline} />
            
            {/* Expandable content */}
            <AnimatePresence>
              {expanded === stage.id && (
                <motion.div
                  className={styles.itemContent}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className={styles.contentInner}>
                    {/* Video placeholder */}
                    <div className={styles.videoContainer}>
                      <div 
                        className={styles.videoPlaceholder}
                        style={{
                          background: `linear-gradient(135deg, 
                            hsl(${20 + stage.id * 10}, 30%, 20%) 0%, 
                            hsl(${30 + stage.id * 10}, 25%, 15%) 100%)`,
                        }}
                      >
                        <div className={styles.playIcon}>▶</div>
                      </div>
                    </div>
                    
                    {/* Text content */}
                    <div className={styles.textContent}>
                      <p className={styles.description}>{stage.description}</p>
                      <button className={styles.cta} data-cursor="cta">
                        Begin Your Journey
                      </button>
                    </div>
                  </div>
                  
                  {/* Rose gold glow */}
                  <div className={styles.roseGlow} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
