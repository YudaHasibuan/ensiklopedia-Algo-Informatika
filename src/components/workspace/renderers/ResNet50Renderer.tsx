'use client';

import React from 'react';
import type { ResNet50Params, ResNet50StepState } from '@/lib/algorithms/computer-vision/resnet50';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoBlock, isoProject } from '../iso3d';

export function ResNet50Controls({
  params,
  onChangeParams,
}: RendererControlsProps<ResNet50Params>) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <button
        onClick={() => onChangeParams({ ...params, useResidual: !params.useResidual })}
        className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
          params.useResidual
            ? 'bg-indigo-500/20 border-indigo-400/50 text-indigo-300'
            : 'bg-[#1F1F1F] border-[#313131] text-[#A5A5A5]'
        }`}
      >
        {params.useResidual ? 'Skip (+x): AKTIF' : 'Plain Net (No Skip)'}
      </button>
      <select
        value={params.stage}
        onChange={(e) => onChangeParams({ ...params, stage: e.target.value as 'stage2' | 'stage4' })}
        className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2 py-1 text-xs text-white"
      >
        <option value="stage2">Stage 2 (256 ch)</option>
        <option value="stage4">Stage 4 (1024 ch)</option>
      </select>
    </div>
  );
}

export function ResNet50Canvas({ step }: RendererCanvasProps<ResNet50StepState>) {
  const originX = 115;
  const originY = 122;
  const scaleX = 24;
  const scaleY = 10;
  const scaleZ = 28;

  // Coordinates for skip connection arc from before conv1 to after conv3
  const [startX, startY] = isoProject(-0.3, 0.5, 1.5, originX, originY, scaleX, scaleY, scaleZ);
  const [endX, endY] = isoProject(4.3, 0.5, 1.5, originX, originY, scaleX, scaleY, scaleZ);
  const midX = (startX + endX) / 2;
  const midY = Math.min(startY, endY) - 52;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2">
      <svg viewBox="0 0 430 220" className="w-full max-h-[275px]">
        {/* Skip Connection Arc (+x) */}
        {step.useResidual && (
          <g>
            <path
              d={`M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`}
              fill="none"
              stroke="#10B981"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <text
              x={midX}
              y={midY + 14}
              textAnchor="middle"
              fill="#34D399"
              fontSize="8.5"
              fontFamily="monospace"
              fontWeight="bold"
            >
              Identity Skip (+x = {step.inputX})
            </text>
          </g>
        )}

        {/* 3D Bottleneck Tensor Blocks: 1x1 Reduce -> 3x3 Spatial -> 1x1 Expand */}
        {step.layers.map((layer, idx) => {
          const x = idx * 1.45;
          const h = idx === 1 ? 1.1 : 1.75; // bottleneck compression visual in 3D
          const isBackprop = step.phase === 'backprop';
          const gradScale = isBackprop ? layer.gradientNorm : 1;

          const topC = layer.isActive || step.useResidual ? '#6366F1' : '#3F3F46';
          const leftC = layer.isActive || step.useResidual ? '#4F46E5' : '#27272A';
          const rightC = layer.isActive || step.useResidual ? '#4338CA' : '#18181B';
          const strokeC = layer.isActive ? '#A5B4FC' : '#52525B';

          const [lx, ly] = isoProject(x + 0.45, 0.45, h * gradScale + 0.35, originX, originY, scaleX, scaleY, scaleZ);
          const [bx, by] = isoProject(x + 0.45, 1.4, 0, originX, originY, scaleX, scaleY, scaleZ);

          return (
            <g key={layer.id}>
              <IsoBlock
                x={x}
                y={0}
                w={0.9}
                d={0.9}
                h={Math.max(0.3, h * gradScale)}
                topColor={topC}
                leftColor={leftC}
                rightColor={rightC}
                strokeColor={strokeC}
                originX={originX}
                originY={originY}
                scaleX={scaleX}
                scaleY={scaleY}
                scaleZ={scaleZ}
              />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                fill="#E0E7FF"
                fontSize="7.5"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {layer.name}
              </text>
              <text
                x={bx}
                y={by + 10}
                textAnchor="middle"
                fill="#A5A5A5"
                fontSize="7"
                fontFamily="monospace"
              >
                {layer.channels}ch {isBackprop ? `· ∇${(layer.gradientNorm * 100).toFixed(0)}%` : ''}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-[#A5A5A5]">
        <span>
          F(x): <strong className="text-indigo-300">{step.residualFx}</strong>
        </span>
        <span>
          H(x): <strong className="text-white">{step.outputHx}</strong>
        </span>
        <span>
          Retensi Gradien:{' '}
          <strong className={step.useResidual ? 'text-emerald-400' : 'text-rose-400'}>
            {step.gradientRetentionPct}%
          </strong>
        </span>
      </div>
    </div>
  );
}

