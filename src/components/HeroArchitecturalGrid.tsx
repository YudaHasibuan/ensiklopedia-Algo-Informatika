'use client';

import React, { useEffect, useRef } from 'react';

interface GridPulse {
  axis: 'h' | 'v';
  pos: number;
  progress: number;
  speed: number;
  color: string;
}

/**
 * Architectural Grid background (Option 3):
 * Subtle coordinate grid with occasional data-pulse streaks along grid axes
 * and a soft radial vignette to keep center hero typography crisp.
 */
export function HeroArchitecturalGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const pulseColors = [
      'rgba(56, 189, 248, 0.45)',  // Sky Blue (#38BDF8)
      'rgba(16, 185, 129, 0.38)',  // Emerald (#10B981)
      'rgba(139, 92, 246, 0.35)',  // Violet (#8B5CF6)
    ];

    const pulses: GridPulse[] = Array.from({ length: 7 }, (_, i) => ({
      axis: i % 2 === 0 ? 'h' : 'v',
      pos: Math.random(),
      progress: Math.random(),
      speed: 0.0014 + Math.random() * 0.0014,
      color: pulseColors[i % pulseColors.length],
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const step = 48;
      ctx.strokeStyle = 'rgba(39, 39, 39, 0.65)';
      ctx.lineWidth = 1;

      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
        ctx.stroke();
      }

      for (const p of pulses) {
        p.progress += p.speed;
        if (p.progress > 1.2) {
          p.progress = -0.2;
          p.pos = Math.random();
        }

        if (p.axis === 'h') {
          const y = Math.floor((p.pos * height) / step) * step + 0.5;
          const x = p.progress * width;
          const grad = ctx.createLinearGradient(x - 90, y, x, y);
          grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
          grad.addColorStop(1, p.color);
          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(x - 90, y);
          ctx.lineTo(x, y);
          ctx.stroke();
        } else {
          const x = Math.floor((p.pos * width) / step) * step + 0.5;
          const y = p.progress * height;
          const grad = ctx.createLinearGradient(x, y - 80, x, y);
          grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
          grad.addColorStop(1, p.color);
          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(x, y - 80);
          ctx.lineTo(x, y);
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      <canvas ref={canvasRef} className="w-full h-full" />
      {/* Soft vignette so center typography & edges blend cleanly into #000000 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.92) 100%)',
        }}
      />
    </div>
  );
}

