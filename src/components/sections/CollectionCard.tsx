'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './CollectionCard.module.css';

interface CollectionCardProps {
  name: string;
  year: string;
  image: string;
  description: string;
  index: number;
}

export default function CollectionCard({
  name,
  year,
  image,
  description,
  index,
}: CollectionCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePosition({ x, y });
  };
  
  return (
    <motion.div
      className={styles.card}
      data-cursor="product"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {/* Image container with vignette */}
      <div className={styles.imageContainer}>
        {/* Placeholder gradient bg for now - would be actual image */}
        <div 
          className={styles.image}
          style={{
            background: `linear-gradient(45deg, 
              hsl(${30 + index * 15}, 30%, 15%) 0%, 
              hsl(${40 + index * 15}, 40%, 25%) 50%,
              hsl(${30 + index * 15}, 30%, 15%) 100%)`,
          }}
        />
        
        {/* Vignette overlay */}
        <div className={styles.vignette} />
        
        {/* Prismatic light leak effect */}
        <motion.div
          className={styles.lightLeak}
          animate={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(
              ellipse at ${mousePosition.x * 100}% ${mousePosition.y * 100}%,
              rgba(255, 100, 150, 0.15) 0%,
              rgba(150, 200, 255, 0.1) 25%,
              rgba(255, 200, 100, 0.1) 50%,
              transparent 70%
            )`,
          }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      {/* Card content */}
      <div className={styles.content}>
        <h3 className={styles.name}>{name}</h3>
        <span className={styles.year}>{year}</span>
        <p className={styles.description}>{description}</p>
      </div>
      
      {/* Border glow on hover */}
      <motion.div
        className={styles.borderGlow}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
