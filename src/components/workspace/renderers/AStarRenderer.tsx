'use client';

import React from 'react';
import type { AStarParams, AStarStepState } from '@/lib/algorithms/pathfinding/astar';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoBlock, isoProject } from '../iso3d';

export function AStarControls({ params, onChangeParams }: RendererControlsProps<AStarParams>) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-[#A5A5A5]">Heuristik:</span>
      <select
        value={params.heuristic}
        onChange={(e) =>
          onChangeParams({ ...params, heuristic: e.target.value as 'manhattan' | 'euclidean' })
        }
        className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2.5 py-1 text-xs text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
      >
        <option value="manhattan">Manhattan</option>
        <option value="euclidean">Euclidean</option>
      </select>
    </div>
  );
}

export function AStarCanvas({ step }: RendererCanvasProps<AStarStepState>) {
  const rows = step.grid.length || 10;
  const cols = step.grid[0]?.length || 12;
  const originX = 210;
  const originY = 40;
  const scaleX = Math.min(16, 170 / Math.max(rows, cols));
  const scaleY = scaleX * 0.5;
  const scaleZ = scaleX * 0.95;

  // Painter's algorithm order (r + c ascending)
  const cells = step.grid.flatMap((row) => row).sort((a, b) => a.r + a.c - (b.r + b.c));

  const cur = step.currentCell;
  const curPos = cur
    ? isoProject(cur.c + 0.44, cur.r + 0.44, 0.95, originX, originY, scaleX, scaleY, scaleZ)
    : null;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <svg viewBox="0 0 440 260" className="w-full max-h-[300px]">
        <defs>
          <radialGradient id="astarActiveGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {cells.map((cell) => {
          let h = 0.08;
          let topColor = '#18181B';
          let leftColor = '#111113';
          let rightColor = '#09090B';
          let strokeColor = '#272727';

          if (cell.isWall) {
            h = 1.15;
            topColor = '#3F3F46';
            leftColor = '#27272A';
            rightColor = '#18181B';
            strokeColor = '#52525B';
          } else if (cell.isStart) {
            h = 0.45;
            topColor = '#10B981';
            leftColor = '#059669';
            rightColor = '#047857';
            strokeColor = '#34D399';
          } else if (cell.isTarget) {
            h = 0.45;
            topColor = '#F43F5E';
            leftColor = '#E11D48';
            rightColor = '#BE123C';
            strokeColor = '#FDA4AF';
          } else if (cell.status === 'path') {
            h = 0.35;
            topColor = '#F59E0B';
            leftColor = '#D97706';
            rightColor = '#B45309';
            strokeColor = '#FCD34D';
          } else if (cell.status === 'open') {
            h = 0.22;
            topColor = '#0284C7';
            leftColor = '#0369A1';
            rightColor = '#075985';
            strokeColor = '#38BDF8';
          } else if (cell.status === 'closed') {
            h = 0.14;
            topColor = '#27272A';
            leftColor = '#18181B';
            rightColor = '#0F0F12';
            strokeColor = '#3F3F46';
          }

          return (
            <IsoBlock
              key={`${cell.r}-${cell.c}`}
              x={cell.c}
              y={cell.r}
              h={h}
              topColor={topColor}
              leftColor={leftColor}
              rightColor={rightColor}
              strokeColor={strokeColor}
              originX={originX}
              originY={originY}
              scaleX={scaleX}
              scaleY={scaleY}
              scaleZ={scaleZ}
              title={`(${cell.r},${cell.c}) g=${cell.g} h=${cell.h} f=${cell.f}`}
            />
          );
        })}

        {curPos && (
          <g>
            <circle cx={curPos[0]} cy={curPos[1]} r="14" fill="url(#astarActiveGlow)" />
            <circle cx={curPos[0]} cy={curPos[1]} r="4" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.5" />
          </g>
        )}
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-[#A5A5A5]">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-emerald-500" />
          <span>Mulai (S)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-rose-500" />
          <span>Tujuan (G)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-[#3F3F46]" />
          <span>Dinding 3D</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-sky-500" />
          <span>Open Set</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-amber-400" />
          <span>Jalur Optimal</span>
        </div>
      </div>
    </div>
  );
}
