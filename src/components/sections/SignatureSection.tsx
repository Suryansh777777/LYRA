'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SparkleSystem } from '@/components/ui';
import styles from './SignatureSection.module.css';

const products = [
  {
    id: 1,
    name: 'The Aurora Ring',
    price: '€42,500',
    description: 'A 3.2ct cushion-cut diamond set in 18k rose gold with pavé diamond band.',
    specs: ['3.2ct Cushion Diamond', '18K Rose Gold', 'VS1 Clarity', 'F Color'],
  },
  {
    id: 2,
    name: 'Celestial Earrings',
    price: '€28,000',
    description: 'Cascading pear-shaped sapphires suspended in platinum with diamond halos.',
    specs: ['4.8ct Sapphires', 'Platinum', '1.2ct Diamonds', 'Handcrafted'],
  },
  {
    id: 3,
    name: 'Heritage Necklace',
    price: '€165,000',
    description: 'An heirloom-worthy piece featuring a 12ct emerald surrounded by antique-cut diamonds.',
    specs: ['12ct Colombian Emerald', '18K Yellow Gold', '8ct Diamonds', 'Limited Edition'],
  },
  {
    id: 4,
    name: 'Infinity Bracelet',
    price: '€38,500',
    description: 'Alternating baguette and round diamonds create an endless ribbon of light.',
    specs: ['6.5ct Diamonds', 'Platinum', 'VVS Clarity', 'Bespoke Sizing'],
  },
];

export default function SignatureSection() {
  const [activeProduct, setActiveProduct] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  
  return (
    <section className={styles.signature}>
      {/* Header */}
      <div className={styles.header}>
        <span className={styles.label}>Signature Pieces</span>
        <h2 className={styles.title}>Treasures Unveiled</h2>
      </div>
      
      {/* Product grid */}
      <div className={styles.grid}>
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            className={styles.productWrapper}
            data-cursor="product"
            onHoverStart={() => setActiveProduct(product.id)}
            onHoverEnd={() => setActiveProduct(null)}
            onClick={() => setSelectedProduct(product)}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <SparkleSystem className={styles.sparkleContainer}>
              <motion.div
                className={styles.product}
                animate={{
                  filter: activeProduct === null || activeProduct === product.id 
                    ? 'brightness(1)' 
                    : 'brightness(0.3)',
                }}
                transition={{ duration: 0.4 }}
              >
                {/* Circular frame */}
                <div className={styles.frame}>
                  {/* Placeholder product visual */}
                  <div 
                    className={styles.productVisual}
                    style={{
                      background: `radial-gradient(circle, 
                        hsl(${35 + index * 10}, 40%, 60%) 0%, 
                        hsl(${35 + index * 10}, 30%, 30%) 100%)`,
                    }}
                  />
                  
                  {/* Rotating ring animation */}
                  <motion.div
                    className={styles.rotatingRing}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
                
                {/* Product info */}
                <div className={styles.productInfo}>
                  <h3 className={styles.productName}>{product.name}</h3>
                  <span className={styles.productPrice}>{product.price}</span>
                </div>
                
                {/* Spotlight effect */}
                <motion.div
                  className={styles.spotlight}
                  animate={{
                    opacity: activeProduct === product.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </SparkleSystem>
          </motion.div>
        ))}
      </div>
      
      {/* Product modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              className={styles.modal}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Product in modal */}
              <motion.div
                className={styles.modalProduct}
                layoutId={`product-${selectedProduct.id}`}
              >
                <SparkleSystem maxSparkles={5}>
                  <div 
                    className={styles.modalProductVisual}
                    style={{
                      background: `radial-gradient(circle, 
                        hsl(${35 + (selectedProduct.id - 1) * 10}, 40%, 60%) 0%, 
                        hsl(${35 + (selectedProduct.id - 1) * 10}, 30%, 30%) 100%)`,
                    }}
                  />
                </SparkleSystem>
              </motion.div>
              
              {/* Modal content */}
              <div className={styles.modalContent}>
                <h3 className={styles.modalTitle}>{selectedProduct.name}</h3>
                <span className={styles.modalPrice}>{selectedProduct.price}</span>
                <p className={styles.modalDescription}>{selectedProduct.description}</p>
                
                <ul className={styles.specs}>
                  {selectedProduct.specs.map((spec, i) => (
                    <li key={i}>{spec}</li>
                  ))}
                </ul>
                
                <button className={`btn-primary btn-glow ${styles.modalCTA}`}>
                  Book Private Viewing
                </button>
              </div>
              
              {/* Close button */}
              <button
                className={styles.closeButton}
                onClick={() => setSelectedProduct(null)}
                aria-label="Close"
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
