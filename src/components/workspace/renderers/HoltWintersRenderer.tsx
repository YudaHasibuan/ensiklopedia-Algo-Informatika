'use client';

import React from 'react';
import type { HoltWintersParams, HoltWintersStepState } from '@/lib/algorithms/forecasting/holt-winters';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoBlock, isoProject } from '../iso3d';

export function HoltWintersControls({
  params,
  onChangeParams,
}: RendererControlsProps<HoltWintersParams>) {
  return (
    <div className="flex items-center gap-2 text-xs font-mono">
      <button
        onClick={() => onChangeParams({ ...params, alpha: params.alpha === 0.4 ? 0.6 : 0.4 })}
        className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2 py-1 text-cyan-400 hover:text-white"
      >
        α={params.alpha}
      </button>
      <button
        onClick={() => onChangeParams({ ...params, beta: params.beta === 0.3 ? 0.5 : 0.3 })}
        className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2 py-1 text-cyan-400 hover:text-white"
      >
        β={params.beta}
      </button>
      <button
        onClick={() => onChangeParams({ ...params, gamma: params.gamma === 0.5 ? 0.7 : 0.5 })}
        className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2 py-1 text-cyan-400 hover:text-white"
      >
        γ={params.gamma}
      </button>
    </div>
  );
}

export function HoltWintersCanvas({ step }: RendererCanvasProps<HoltWintersStepState>) {
  const maxVal = 115;
  const originX = 75;
  const originY = 128;
  const scaleX = 16;
  const scaleY = 5.5;
  const scaleZ = 34;

  return (
    <div className="w-full h-full flex flex-col justify-center gap-3">
      <svg viewBox="0 0 430 220" className="w-full max-h-[260px]">
        {step.points.map((pt, idx) => {
          const isFuture = pt.actual === null;
          const val = isFuture ? pt.forecast ?? 0 : pt.actual ?? 0;
          const h = Math.max(0.2, (val / maxVal) * 2.8);
          const x = idx * 0.92;
          const [lx, ly] = isoProject(x + 0.35, 1.4, 0, originX, originY, scaleX, scaleY, scaleZ);

          return (
            <g key={pt.t}>
              <IsoBlock
                x={x}
                y={0}
                w={0.66}
                d={0.66}
                h={h}
                topColor={isFuture ? '#06B6D4' : '#3F3F46'}
                leftColor={isFuture ? '#0891B2' : '#27272A'}
                rightColor={isFuture ? '#0E7490' : '#18181B'}
                strokeColor={isFuture ? '#67E8F9' : '#52525B'}
                originX={originX}
                originY={originY}
                scaleX={scaleX}
                scaleY={scaleY}
                scaleZ={scaleZ}
                title={`${pt.label}: ${val}`}
              />
              {idx % 2 === 0 || isFuture ? (
                <text
                  x={lx}
                  y={ly + 10}
                  textAnchor="middle"
                  fill={isFuture ? '#22D3EE' : '#A5A5A5'}
                  fontSize="6.5"
                  fontFamily="monospace"
                >
                  {pt.label}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A5A5A5] font-mono">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded bg-[#3F3F46]" /> Siklus Historis 3D
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded bg-cyan-400" /> Proyeksi Musiman 3D
          </span>
        </div>
        <div>
          MAPE: <strong className="text-cyan-400">{step.mape}%</strong> | RMSE:{' '}
          <strong className="text-cyan-400">{step.rmse}</strong>
        </div>
      </div>
    </div>
  );
}
