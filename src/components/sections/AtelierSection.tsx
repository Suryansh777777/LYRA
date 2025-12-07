'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './AtelierSection.module.css';

gsap.registerPlugin(ScrollTrigger);

const craftStages = [
  {
    id: 1,
    name: 'Design',
    description: 'Every piece begins with a whispered idea, translated into delicate sketches that capture the essence of your vision.',
    annotation: 'Initial Consultation',
    counter: '2-4 Weeks',
  },
  {
    id: 2,
    name: 'Forge',
    description: 'Master goldsmiths shape precious metals by hand, using techniques passed down through generations.',
    annotation: 'Hand Forging',
    counter: '48 Hours',
  },
  {
    id: 3,
    name: 'Set',
    description: 'Each stone is hand-selected and set with precision that borders on obsession. Light must dance perfectly.',
    annotation: 'Stone Setting',
    counter: '120+ Stones',
  },
  {
    id: 4,
    name: 'Polish',
    description: 'The final ritual. Hours of dedicated polishing until the metal whispers and the light sings.',
    annotation: 'Hand Polishing',
    counter: '48 Hours',
  },
];

export default function AtelierSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stagesRef = useRef<HTMLDivElement>(null);
  const annotationRefs = useRef<(HTMLDivElement | null)[]>([]);
  
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const stages = stagesRef.current;
    if (!section || !video || !stages) return;
    
    const stageElements = stages.querySelectorAll('[data-stage]');
    
    // Main scroll trigger for the section
    ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        // Scrub video based on scroll position
        if (video.duration) {
          video.currentTime = self.progress * video.duration;
        }
      },
    });
    
    // Individual stage animations
    stageElements.forEach((stage, index) => {
      gsap.fromTo(stage,
        { opacity: 0.3, x: 30 },
        {
          opacity: 1,
          x: 0,
          scrollTrigger: {
            trigger: stage,
            start: 'top 70%',
            end: 'top 30%',
            scrub: true,
          },
        }
      );
      
      // Annotation reveal
      const annotation = annotationRefs.current[index];
      if (annotation) {
        gsap.fromTo(annotation,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            scrollTrigger: {
              trigger: stage,
              start: 'top 50%',
              end: 'top 30%',
              scrub: true,
            },
          }
        );
      }
    });
    
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);
  
  return (
    <section ref={sectionRef} className={styles.atelier}>
      {/* Section header */}
      <div className={styles.header}>
        <span className={styles.label}>The Atelier</span>
        <h2 className={styles.title}>The Making</h2>
      </div>
      
      <div className={styles.content}>
        {/* Video side */}
        <div className={styles.videoContainer}>
          <div className={styles.videoWrapper}>
            {/* Placeholder video - in production would be actual craftsman footage */}
            <video
              ref={videoRef}
              className={styles.video}
              muted
              playsInline
              preload="auto"
            >
              {/* Would load actual video in production */}
            </video>
            
            {/* Placeholder gradient for demo */}
            <div className={styles.videoPlaceholder}>
              <div className={styles.craftVisual} />
            </div>
            
            {/* Floating annotations */}
            {craftStages.map((stage, index) => (
              <div
                key={stage.id}
                ref={el => { annotationRefs.current[index] = el; }}
                className={styles.annotation}
                style={{ top: `${20 + index * 20}%` }}
              >
                <span className={styles.annotationLabel}>{stage.annotation}</span>
                <span className={styles.annotationCounter}>{stage.counter}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Text side */}
        <div ref={stagesRef} className={styles.stages}>
          {craftStages.map((stage) => (
            <div
              key={stage.id}
              data-stage={stage.id}
              className={styles.stage}
            >
              <span className={styles.stageNumber}>0{stage.id}</span>
              <h3 className={styles.stageName}>{stage.name}</h3>
              <p className={styles.stageDescription}>{stage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
