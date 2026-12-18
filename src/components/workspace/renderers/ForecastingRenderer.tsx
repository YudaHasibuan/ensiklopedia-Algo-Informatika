'use client';

import React from 'react';
import type { ForecastingParams, ForecastingStepState } from '@/lib/algorithms/forecasting/moving-average';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoBlock, isoProject } from '../iso3d';

export function ForecastingControls({
  params,
  onChangeParams,
}: RendererControlsProps<ForecastingParams>) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <button
        onClick={() => onChangeParams({ ...params, methodType: 'sma' })}
        className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
          params.methodType === 'sma'
            ? 'bg-cyan-500 text-black'
            : 'bg-[#1F1F1F] text-[#A5A5A5] hover:text-white'
        }`}
      >
        SMA (N={params.windowSize})
      </button>
      <button
        onClick={() => onChangeParams({ ...params, methodType: 'ses' })}
        className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
          params.methodType === 'ses'
            ? 'bg-cyan-500 text-black'
            : 'bg-[#1F1F1F] text-[#A5A5A5] hover:text-white'
        }`}
      >
        SES (α={params.alpha})
      </button>
    </div>
  );
}

export function ForecastingCanvas({ step }: RendererCanvasProps<ForecastingStepState>) {
  const pts = step.dataPoints;
  const maxVal = Math.max(100, ...pts.map((p) => Math.max(p.actual || 0, p.forecast || 0)));
  const originX = 110;
  const originY = 125;
  const scaleX = 20;
  const scaleY = 7;
  const scaleZ = 34;

  return (
    <div className="w-full h-full flex flex-col justify-center">
      <svg viewBox="0 0 420 220" className="w-full max-h-[260px]">
        {pts.map((pt, idx) => {
          const actualH = pt.actual > 0 ? Math.max(0.15, (pt.actual / maxVal) * 2.8) : 0;
          const forecastH = pt.forecast ? Math.max(0.15, (pt.forecast / maxVal) * 2.8) : 0;
          const x = idx * 0.95;
          const [lx, ly] = isoProject(x + 0.4, 2.5, 0, originX, originY, scaleX, scaleY, scaleZ);

          return (
            <g key={idx}>
              {actualH > 0 && (
                <IsoBlock
                  x={x}
                  y={0}
                  w={0.68}
                  d={0.68}
                  h={actualH}
                  topColor={pt.isCurrentWindow ? '#22D3EE' : '#3F3F46'}
                  leftColor={pt.isCurrentWindow ? '#0891B2' : '#27272A'}
                  rightColor={pt.isCurrentWindow ? '#0E7490' : '#18181B'}
                  strokeColor={pt.isCurrentWindow ? '#67E8F9' : '#52525B'}
                  originX={originX}
                  originY={originY}
                  scaleX={scaleX}
                  scaleY={scaleY}
                  scaleZ={scaleZ}
                  title={`${pt.label}: Aktual ${pt.actual}`}
                />
              )}
              {forecastH > 0 && (
                <IsoBlock
                  x={x}
                  y={1.15}
                  w={0.68}
                  d={0.68}
                  h={forecastH}
                  topColor="#06B6D4"
                  leftColor="#0891B2"
                  rightColor="#0E7490"
                  strokeColor="#67E8F9"
                  opacity={0.9}
                  originX={originX}
                  originY={originY}
                  scaleX={scaleX}
                  scaleY={scaleY}
                  scaleZ={scaleZ}
                  title={`${pt.label}: Ramalan ${pt.forecast}`}
                />
              )}
              <text
                x={lx}
                y={ly + 10}
                textAnchor="middle"
                fill="#A5A5A5"
                fontSize="7"
                fontFamily="monospace"
              >
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A5A5A5]">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded bg-[#3F3F46]" /> Data Aktual 3D
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded bg-cyan-400" /> Hasil Ramalan 3D
          </span>
        </div>
        <div className="font-mono">
          MAE: <strong className="text-cyan-400">{step.mae}</strong> | RMSE:{' '}
          <strong className="text-cyan-400">{step.rmse}</strong>
        </div>
      </div>
    </div>
  );
}
