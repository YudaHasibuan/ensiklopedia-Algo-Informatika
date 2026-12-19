'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FLUID_EASE } from './MotionPrimitives';

interface HeroCockpitTiltProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 3D Scroll Tilt + Glow wrapper (Option 4):
 * Uses Framer Motion useScroll + useTransform to smoothly tilt from rotateX(10deg) -> rotateX(0deg)
 * as the user scrolls the cockpit into the center of the viewport.
 */
export function HeroCockpitTilt({ children, className = '' }: HeroCockpitTiltProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 95%', 'center 55%'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [10, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.75, 0.95, 1]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ perspective: 1100 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 36, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.9, delay: 0.4, ease: FLUID_EASE }}
        style={{
          rotateX,
          scale,
          opacity,
          transformStyle: 'preserve-3d',
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

