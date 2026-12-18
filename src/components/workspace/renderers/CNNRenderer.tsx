'use client';

import React from 'react';
import type { CNNFilterType, CNNParams, CNNStepState } from '@/lib/algorithms/computer-vision/cnn';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoBlock, isoProject } from '../iso3d';

export function CNNControls({ params, onChangeParams }: RendererControlsProps<CNNParams>) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-[#A5A5A5]">Kernel 3×3:</span>
      <select
        value={params.filterType}
        onChange={(e) => onChangeParams({ filterType: e.target.value as CNNFilterType })}
        className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2.5 py-1 text-xs text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
      >
        <option value="vertical_edge">Vertical Edge</option>
        <option value="horizontal_edge">Horizontal Edge</option>
        <option value="sharpen">Sharpen</option>
      </select>
    </div>
  );
}

export function CNNCanvas({ step }: RendererCanvasProps<CNNStepState>) {
  const inputCells = step.inputGrid
    .flatMap((row, r) => row.map((val, c) => ({ r, c, val })))
    .sort((a, b) => a.r + a.c - (b.r + b.c));

  const featureCells = step.featureMap
    .flatMap((row, r) => row.map((val, c) => ({ r, c, val })))
    .sort((a, b) => a.r + a.c - (b.r + b.c));

  const poolCells = step.pooledMap
    .flatMap((row, r) => row.map((val, c) => ({ r, c, val })))
    .sort((a, b) => a.r + a.c - (b.r + b.c));

  const inKernel = (r: number, c: number) =>
    step.kernelPos !== null &&
    r >= step.kernelPos.r &&
    r < step.kernelPos.r + 3 &&
    c >= step.kernelPos.c &&
    c < step.kernelPos.c + 3;

  const [lbl1x, lbl1y] = isoProject(2.5, 6.6, 0, 95, 72, 11, 5.5, 13);
  const [lbl2x, lbl2y] = isoProject(1.5, 4.6, 0, 255, 86, 12, 6, 13);
  const [lbl3x, lbl3y] = isoProject(0.8, 2.8, 0, 365, 102, 14, 7, 13);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <svg viewBox="0 0 430 220" className="w-full max-h-[285px]">
        {/* Stage 1: 6x6 Input Image 3D Tiles */}
        {inputCells.map(({ r, c, val }) => {
          const active = inKernel(r, c);
          const h = 0.18 + (val / 9) * 0.75;
          const bright = Math.round(35 + (val / 9) * 140);
          return (
            <IsoBlock
              key={`in-${r}-${c}`}
              x={c}
              y={r}
              w={0.85}
              d={0.85}
              h={h}
              topColor={active ? '#6366F1' : `rgb(${bright}, ${bright}, ${bright + 10})`}
              leftColor={active ? '#4F46E5' : `rgb(${bright - 20}, ${bright - 20}, ${bright - 10})`}
              rightColor={active ? '#4338CA' : `rgb(${bright - 30}, ${bright - 30}, ${bright - 25})`}
              strokeColor={active ? '#A5B4FC' : '#272727'}
              originX={95}
              originY={72}
              scaleX={11}
              scaleY={5.5}
              scaleZ={13}
              title={`Pixel (${r},${c}) = ${val}`}
            />
          );
        })}
        <text x={lbl1x} y={lbl1y + 10} textAnchor="middle" fill="#A5A5A5" fontSize="7.5" fontFamily="monospace">
          Input 6×6
        </text>

        {/* Stage 2: 4x4 Feature Map 3D Tiles */}
        {featureCells.map(({ r, c, val }) => {
          const hasVal = val !== null;
          const norm = hasVal ? Math.min(1, Math.max(0, Math.abs(val!) / 20)) : 0;
          const h = hasVal ? 0.18 + norm * 0.9 : 0.08;
          const isPos = hasVal && val! > 0;
          return (
            <IsoBlock
              key={`fm-${r}-${c}`}
              x={c}
              y={r}
              w={0.85}
              d={0.85}
              h={h}
              topColor={!hasVal ? '#18181B' : isPos ? '#818CF8' : '#3F3F46'}
              leftColor={!hasVal ? '#111113' : isPos ? '#6366F1' : '#27272A'}
              rightColor={!hasVal ? '#09090B' : isPos ? '#4F46E5' : '#18181B'}
              strokeColor={hasVal && isPos ? '#C7D2FE' : '#272727'}
              originX={255}
              originY={86}
              scaleX={12}
              scaleY={6}
              scaleZ={13}
              title={`Feature (${r},${c}) = ${val ?? '-'}`}
            />
          );
        })}
        <text x={lbl2x} y={lbl2y + 10} textAnchor="middle" fill="#A5B4FC" fontSize="7.5" fontFamily="monospace">
          Feature Map 4×4
        </text>

        {/* Stage 3: 2x2 Max Pooled 3D Tiles */}
        {poolCells.map(({ r, c, val }) => {
          const hasVal = val !== null;
          const norm = hasVal ? Math.min(1, Math.max(0, val! / 20)) : 0;
          const h = hasVal ? 0.25 + norm * 1.15 : 0.1;
          return (
            <IsoBlock
              key={`pool-${r}-${c}`}
              x={c}
              y={r}
              w={0.85}
              d={0.85}
              h={h}
              topColor={hasVal ? '#10B981' : '#18181B'}
              leftColor={hasVal ? '#059669' : '#111113'}
              rightColor={hasVal ? '#047857' : '#09090B'}
              strokeColor={hasVal ? '#6EE7B7' : '#272727'}
              originX={365}
              originY={102}
              scaleX={14}
              scaleY={7}
              scaleZ={13}
              title={`Pool (${r},${c}) = ${val ?? '-'}`}
            />
          );
        })}
        <text x={lbl3x} y={lbl3y + 10} textAnchor="middle" fill="#6EE7B7" fontSize="7.5" fontFamily="monospace">
          MaxPool 2×2
        </text>
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-[#A5A5A5]">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded bg-[#6366F1]" /> Kernel 3×3 Aktif
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded bg-[#818CF8]" /> Feature Map (ReLU)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded bg-[#10B981]" /> Output MaxPool 2×2
        </span>
      </div>
    </div>
  );
}

