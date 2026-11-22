'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * Fades content up once when it enters the viewport.
 * Uses only opacity + transform (GPU-composited) so scrolling stays smooth.
 */
export default function Reveal({ children, delay = 0, duration = 0.7, y = 24, className = '' }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
