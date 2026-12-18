'use client';

import React from 'react';
import type { DBSCANParams, DBSCANStepState } from '@/lib/algorithms/data-mining/dbscan';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoFloorGrid, IsoSphereNode, isoProject } from '../iso3d';

const CLUSTER_COLORS = ['#10B981', '#38BDF8', '#F59E0B', '#8B5CF6', '#EC4899'];

export function DBSCANControls({ params, onChangeParams }: RendererControlsProps<DBSCANParams>) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <label className="flex items-center gap-1.5 text-[#A5A5A5]">
        <span>ε:</span>
        <select
          value={params.eps}
          onChange={(e) => onChangeParams({ ...params, eps: Number(e.target.value) })}
          className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2 py-1 text-xs text-white"
        >
          <option value={9}>9</option>
          <option value={12}>12</option>
          <option value={16}>16</option>
        </select>
      </label>
      <label className="flex items-center gap-1.5 text-[#A5A5A5]">
        <span>MinPts:</span>
        <select
          value={params.minPts}
          onChange={(e) => onChangeParams({ ...params, minPts: Number(e.target.value) })}
          className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2 py-1 text-xs text-white"
        >
          <option value={2}>2</option>
          <option value={3}>3</option>
          <option value={4}>4</option>
        </select>
      </label>
    </div>
  );
}

export function DBSCANCanvas({ step }: RendererCanvasProps<DBSCANStepState>) {
  const originX = 210;
  const originY = 48;
  const scaleX = 16;
  const scaleY = 8;
  const scaleZ = 18;

  const activePt = step.points.find((p) => p.id === step.activePointId);
  const activeFloor = activePt
    ? isoProject((activePt.x / 100) * 10, ((100 - activePt.y) / 100) * 10, 0, originX, originY, scaleX, scaleY, scaleZ)
    : null;

  const sortedPoints = [...step.points].sort((a, b) => a.x + a.y - (b.x + b.y));

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <svg viewBox="0 0 420 245" className="w-full max-h-[300px]">
        <IsoFloorGrid size={10} divisions={5} originX={originX} originY={originY} scaleX={scaleX} scaleY={scaleY} />

        {activeFloor && (
          <ellipse
            cx={activeFloor[0]}
            cy={activeFloor[1]}
            rx={(step.eps / 100) * 10 * scaleX * 1.15}
            ry={(step.eps / 100) * 10 * scaleY * 1.15}
            fill="rgba(16, 185, 129, 0.1)"
            stroke="#10B981"
            strokeWidth="1"
            strokeDasharray="3,2"
          />
        )}

        {sortedPoints.map((p) => {
          const px = (p.x / 100) * 10;
          const py = ((100 - p.y) / 100) * 10;
          const isNoise = p.role === 'noise';
          const isUnvisited = p.role === 'unvisited';
          const color = isUnvisited
            ? '#525252'
            : isNoise
            ? '#F43F5E'
            : CLUSTER_COLORS[p.cluster % CLUSTER_COLORS.length];
          const pz = isNoise ? 0.3 : p.role === 'core' ? 1.5 : 0.9;

          return (
            <IsoSphereNode
              key={p.id}
              x={px}
              y={py}
              z={pz}
              radius={p.role === 'core' ? 5.2 : 4}
              color={color}
              strokeColor={p.id === step.activePointId ? '#FFFFFF' : '#181818'}
              label={isNoise ? '×' : undefined}
              originX={originX}
              originY={originY}
              scaleX={scaleX}
              scaleY={scaleY}
              scaleZ={scaleZ}
            />
          );
        })}
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-[#A5A5A5]">
        <span>
          Klaster: <strong className="text-emerald-400">{step.clusterCount}</strong>
        </span>
        <span>
          Noise/Outlier: <strong className="text-rose-400">{step.noiseCount}</strong>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Core / Border 3D
        </span>
        <span className="flex items-center gap-1.5">
          <span className="text-rose-400 font-bold">×</span> Noise
        </span>
      </div>
    </div>
  );
}
