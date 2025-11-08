'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/motionVariants';

export default function AnimatedFade({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
