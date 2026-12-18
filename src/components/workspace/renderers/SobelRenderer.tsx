'use client';

import React from 'react';
import type { SobelParams, SobelStepState } from '@/lib/algorithms/computer-vision/sobel';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoBlock, isoProject } from '../iso3d';

export function SobelControls({ params, onChangeParams }: RendererControlsProps<SobelParams>) {
  return (
    <div className="flex items-center gap-2 text-xs font-mono">
      <span className="text-[#A5A5A5]">Threshold G:</span>
      {[4, 8, 12].map((val) => (
        <button
          key={val}
          onClick={() => onChangeParams({ edgeThreshold: val })}
          className={`px-2.5 py-0.5 rounded-md font-semibold transition-colors ${
            params.edgeThreshold === val
              ? 'bg-indigo-500 text-white'
              : 'bg-[#1F1F1F] text-[#A5A5A5] hover:text-white'
          }`}
        >
          {val}
        </button>
      ))}
    </div>
  );
}

export function SobelCanvas({ step }: RendererCanvasProps<SobelStepState>) {
  const inputCells = step.image
    .flatMap((row, r) => row.map((val, c) => ({ r, c, val })))
    .sort((a, b) => a.r + a.c - (b.r + b.c));

  const magCells = step.magnitudeMap
    .flatMap((row, r) => row.map((val, c) => ({ r, c, val })))
    .sort((a, b) => a.r + a.c - (b.r + b.c));

  const [lbl1x, lbl1y] = isoProject(2.5, 6.4, 0, 115, 72, 12, 6, 14);
  const [lbl2x, lbl2y] = isoProject(1.5, 4.4, 0, 310, 86, 15, 7.5, 14);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2">
      <svg viewBox="0 0 430 220" className="w-full max-h-[280px]">
        {/* Left: Input Pixel Matrix 3D */}
        {inputCells.map(({ r, c, val }) => {
          const h = 0.2 + (val / 9) * 0.85;
          const bright = Math.round(35 + (val / 9) * 145);
          return (
            <IsoBlock
              key={`in-${r}-${c}`}
              x={c}
              y={r}
              w={0.85}
              d={0.85}
              h={h}
              topColor={`rgb(${bright}, ${bright}, ${bright + 8})`}
              leftColor={`rgb(${bright - 20}, ${bright - 20}, ${bright - 12})`}
              rightColor={`rgb(${bright - 30}, ${bright - 30}, ${bright - 24})`}
              strokeColor="#272727"
              originX={115}
              originY={72}
              scaleX={12}
              scaleY={6}
              scaleZ={14}
            />
          );
        })}
        <text x={lbl1x} y={lbl1y + 10} textAnchor="middle" fill="#A5A5A5" fontSize="7.5" fontFamily="monospace">
          Citra Piksel 6×6
        </text>

        {/* Right: 3D Edge Magnitude Map */}
        {magCells.map(({ r, c, val }) => {
          const hasVal = val !== null;
          const isEdge = hasVal && val! >= step.edgeThreshold;
          const h = hasVal ? 0.14 + Math.min(1.4, (val! / 26) * 1.4) : 0.08;
          return (
            <IsoBlock
              key={`mag-${r}-${c}`}
              x={c}
              y={r}
              w={0.85}
              d={0.85}
              h={h}
              topColor={!hasVal ? '#18181B' : isEdge ? '#6366F1' : '#27272A'}
              leftColor={!hasVal ? '#111113' : isEdge ? '#4F46E5' : '#18181B'}
              rightColor={!hasVal ? '#09090B' : isEdge ? '#4338CA' : '#09090B'}
              strokeColor={isEdge ? '#A5B4FC' : '#272727'}
              originX={310}
              originY={86}
              scaleX={15}
              scaleY={7.5}
              scaleZ={14}
              title={`G(${r},${c}) = ${val ?? '-'}`}
            />
          );
        })}
        <text x={lbl2x} y={lbl2y + 10} textAnchor="middle" fill="#A5B4FC" fontSize="7.5" fontFamily="monospace">
          Peta Magnitudo Tepi 3D
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#A5A5A5] font-mono">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded bg-indigo-500" /> Kontur Tepi Kuat (G ≥ {step.edgeThreshold})
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded bg-[#27272A]" /> Area Datar (Non-Tepi)
        </span>
      </div>
    </div>
  );
}

