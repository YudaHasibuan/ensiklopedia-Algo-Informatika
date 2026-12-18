'use client';

import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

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
 * Scroll-triggered reveal implementing Rule B7:
 * translate-y-16 blur-md opacity-0 -> translate-y-0 blur-0 opacity-100 over >= 800ms.
 */
export function FluidReveal({
  children,
  delay = 0,
  duration = 0.85,
  yOffset = 64,
  className = '',
  ...props
}: FluidRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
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
  className?: string;
}

/**
 * Interactive card with Rule B7 scroll reveal + Rule B9 hover/active physics.
 */
export function FluidCard({
  children,
  delay = 0,
  className = '',
  ...props
}: FluidCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={{ y: -4, transition: { duration: 0.3, ease: FLUID_EASE } }}
      whileTap={{ scale: 0.98, transition: { duration: 0.15, ease: FLUID_EASE } }}
      transition={{
        duration: 0.85,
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

