'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface TaglineRevealProps {
  phrase?: string;
}

export function TaglineReveal({
  phrase = 'Berhenti menghafal rumus buta. Bedah logika setiap algoritma lewat visualisasi tiga dimensi yang bisa Anda kendalikan sendiri.',
}: TaglineRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 45%'],
  });

  const words = phrase.split(' ');

  return (
    <section
      ref={containerRef}
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-[680px] mx-auto text-center"
    >
      <p className="text-xs uppercase tracking-widest text-[#7A7A7A] mb-4 font-mono">
        Filosofi Pembelajaran
      </p>
      <h2 className="text-3xl sm:text-5xl font-semibold leading-tight text-wrap-balance tracking-tight">
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <React.Fragment key={i}>
              <Word word={word} progress={scrollYProgress} range={[start, end]} />
              {i < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        })}
      </h2>
    </section>
  );
}

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.25, 1.0]);
  const color = useTransform(progress, range, ['#525252', '#FFFFFF']);

  return (
    <span className="inline-block my-1">
      <motion.span
        style={{ opacity, color }}
        className="transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
      >
        {word}
      </motion.span>
    </span>
  );
}
