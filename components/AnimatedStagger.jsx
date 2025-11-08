'use client';

import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/motionVariants';

export default function AnimatedStagger({ children, className = '' }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: '-100px' }}
      className={className}
    >
      {Array.isArray(children) ? (
        children.map((child, index) => (
          <motion.div key={index} variants={staggerItem}>
            {child}
          </motion.div>
        ))
      ) : (
        <motion.div variants={staggerItem}>{children}</motion.div>
      )}
    </motion.div>
  );
}
