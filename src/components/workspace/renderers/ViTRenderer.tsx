'use client';

import React from 'react';
import type { ViTParams, ViTStepState } from '@/lib/algorithms/computer-vision/vit';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoBlock, isoProject } from '../iso3d';

export function ViTControls({ params, onChangeParams }: RendererControlsProps<ViTParams>) {
  return (
    <div className="flex items-center gap-1.5 text-xs font-mono">
      <span className="text-[#A5A5A5]">Query:</span>
      {[0, 1, 2, 3].map((idx) => (
        <button
          key={idx}
          onClick={() => onChangeParams({ queryPatchIndex: idx })}
          className={`px-2 py-0.5 rounded-md font-semibold transition-colors ${
            params.queryPatchIndex === idx
              ? 'bg-indigo-500 text-white'
              : 'bg-[#1F1F1F] text-[#A5A5A5] hover:text-white'
          }`}
        >
          P{idx + 1}
        </button>
      ))}
    </div>
  );
}

export function ViTCanvas({ step }: RendererCanvasProps<ViTStepState>) {
  const originX = 210;
  const originY = 70;
  const scaleX = 26;
  const scaleY = 13;
  const scaleZ = 28;

  const queryPatch = step.patches[step.queryPatchIndex];
  const qTop = isoProject(
    queryPatch.col * 1.6 + 0.5,
    queryPatch.row * 1.6 + 0.5,
    0.6 + queryPatch.attentionWeight * 1.8,
    originX,
    originY,
    scaleX,
    scaleY,
    scaleZ
  );

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2">
      <svg viewBox="0 0 420 235" className="w-full max-h-[280px]">
        {step.patches.map((patch) => {
          const isQuery = patch.id === step.queryPatchIndex;
          const x = patch.col * 1.6;
          const y = patch.row * 1.6;
          const h = 0.45 + patch.attentionWeight * 1.8;

          const [lx, ly] = isoProject(x + 0.5, y + 0.5, h + 0.35, originX, originY, scaleX, scaleY, scaleZ);

          return (
            <g key={patch.id}>
              <IsoBlock
                x={x}
                y={y}
                w={1.0}
                d={1.0}
                h={h}
                topColor={isQuery ? '#10B981' : '#6366F1'}
                leftColor={isQuery ? '#059669' : '#4F46E5'}
                rightColor={isQuery ? '#047857' : '#4338CA'}
                strokeColor={isQuery ? '#6EE7B7' : '#A5B4FC'}
                opacity={0.45 + patch.attentionWeight * 0.9}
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
                fill="#FFFFFF"
                fontSize="7.5"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {patch.label} ({(patch.attentionWeight * 100).toFixed(0)}%)
              </text>
            </g>
          );
        })}

        {/* Self-Attention Arcs from Query Patch to Other Patches */}
        {step.phase === 'attention' &&
          step.patches.map((target) => {
            if (target.id === queryPatch.id) return null;
            const tTop = isoProject(
              target.col * 1.6 + 0.5,
              target.row * 1.6 + 0.5,
              0.45 + target.attentionWeight * 1.8,
              originX,
              originY,
              scaleX,
              scaleY,
              scaleZ
            );
            const mx = (qTop[0] + tTop[0]) / 2;
            const my = Math.min(qTop[1], tTop[1]) - 26;
            return (
              <path
                key={`attn-${target.id}`}
                d={`M ${qTop[0]} ${qTop[1]} Q ${mx} ${my} ${tTop[0]} ${tTop[1]}`}
                fill="none"
                stroke="#34D399"
                strokeWidth={1 + target.attentionWeight * 4}
                opacity={0.45 + target.attentionWeight}
              />
            );
          })}
      </svg>

      <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#A5A5A5] font-mono">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded bg-emerald-500" /> Query Patch (P{step.queryPatchIndex + 1})
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded bg-indigo-500" /> Target Patches (Tinggi = Bobot Attention)
        </span>
      </div>
    </div>
  );
}

