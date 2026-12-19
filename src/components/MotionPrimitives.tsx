'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type HTMLMotionProps } from 'framer-motion';

/**
 * Curated fluid dynamics easing curve per skill.md (Rule B7).
 */
export const FLUID_EASE = [0.32, 0.72, 0, 1] as const;

interface FluidRevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Scroll-linked background layer reveal (3D Depth Parallax):
 * Headers and section intros glide gently in the back layer while cards surge forward.
 */
export function FluidReveal({
  children,
  delay = 0,
  duration = 0.85,
  yOffset = 28,
  className = '',
  ...props
}: FluidRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'center 75%'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [yOffset, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.25, 0.75, 1]);

  return (
    <div ref={ref} style={{ perspective: 1100 }} className="w-full">
      <motion.div
        style={{ y, scale, opacity, transformStyle: 'preserve-3d' }}
        transition={{ duration, delay, ease: FLUID_EASE }}
        className={`will-change-transform ${className}`}
        {...props}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Above-the-fold staggered entrance for Hero elements.
 */
export function HeroReveal({
  children,
  delay = 0,
  duration = 0.85,
  yOffset = 32,
  className = '',
  ...props
}: FluidRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{
        duration,
        delay,
        ease: FLUID_EASE,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface FluidCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  index?: number;
  className?: string;
}

/**
 * 3D Depth Parallax card (Option 2):
 * Travels from translateZ(-60px) -> 0px with layered vertical parallax speed
 * faster than the background header, plus hover/tap physics.
 */
export function FluidCard({
  children,
  delay = 0,
  index = 0,
  className = '',
  ...props
}: FluidCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'center 72%'],
  });

  const depthSpeed = 36 + (index % 3) * 14;
  const y = useTransform(scrollYProgress, [0, 1], [depthSpeed, 0]);
  const z = useTransform(scrollYProgress, [0, 1], [-60, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.2, 0.75, 1]);

  return (
    <div ref={ref} style={{ perspective: 1000 }} className="h-full">
      <motion.div
        style={{
          y,
          z,
          scale,
          opacity,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ y: -4, transition: { duration: 0.25, ease: FLUID_EASE } }}
        whileTap={{ scale: 0.98, transition: { duration: 0.15, ease: FLUID_EASE } }}
        transition={{ duration: 0.85, delay, ease: FLUID_EASE }}
        className={`h-full will-change-transform ${className}`}
        {...props}
      >
        {children}
      </motion.div>
    </div>
  );
}
