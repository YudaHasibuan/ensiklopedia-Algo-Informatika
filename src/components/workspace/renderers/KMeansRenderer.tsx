'use client';

import React from 'react';
import type { KMeansParams, KMeansStepState } from '@/lib/algorithms/data-mining/kmeans';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoFloorGrid, IsoSphereNode, isoProject } from '../iso3d';

export function KMeansControls({ params, onChangeParams }: RendererControlsProps<KMeansParams>) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-[#A5A5A5]">Jumlah k:</span>
      <div className="flex items-center gap-1">
        {[2, 3, 4, 5].map((kVal) => (
          <button
            key={kVal}
            onClick={() => onChangeParams({ ...params, k: kVal })}
            className={`px-2.5 py-0.5 rounded-md text-xs font-semibold transition-colors ${
              params.k === kVal ? 'bg-emerald-500 text-black' : 'bg-[#1F1F1F] text-[#A5A5A5] hover:text-white'
            }`}
          >
            {kVal}
          </button>
        ))}
      </div>
    </div>
  );
}

export function KMeansCanvas({ step }: RendererCanvasProps<KMeansStepState>) {
  const originX = 210;
  const originY = 48;
  const scaleX = 16;
  const scaleY = 8;
  const scaleZ = 18;

  const sortedPoints = [...step.points].sort((a, b) => a.x + a.y - (b.x + b.y));

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <svg viewBox="0 0 420 245" className="w-full max-h-[300px]">
        <IsoFloorGrid size={10} divisions={5} originX={originX} originY={originY} scaleX={scaleX} scaleY={scaleY} />

        {sortedPoints.map((p) => {
          const px = (p.x / 100) * 10;
          const py = ((100 - p.y) / 100) * 10;
          const pz = p.cluster >= 0 ? 0.8 + (p.cluster % 3) * 0.35 : 0.45;
          const color =
            p.cluster >= 0 ? step.centroids[p.cluster]?.color || '#A5A5A5' : '#525252';
          return (
            <IsoSphereNode
              key={p.id}
              x={px}
              y={py}
              z={pz}
              radius={3.8}
              color={color}
              strokeColor="#181818"
              originX={originX}
              originY={originY}
              scaleX={scaleX}
              scaleY={scaleY}
              scaleZ={scaleZ}
            />
          );
        })}

        {step.centroids.map((c) => {
          const cx = (c.x / 100) * 10;
          const cy = ((100 - c.y) / 100) * 10;
          const prev =
            c.previousX !== undefined
              ? isoProject((c.previousX / 100) * 10, ((100 - (c.previousY || 0)) / 100) * 10, 1.85, originX, originY, scaleX, scaleY, scaleZ)
              : null;
          const cur = isoProject(cx, cy, 1.85, originX, originY, scaleX, scaleY, scaleZ);

          return (
            <g key={c.id}>
              {prev && (
                <line
                  x1={prev[0]}
                  y1={prev[1]}
                  x2={cur[0]}
                  y2={cur[1]}
                  stroke={c.color}
                  strokeWidth="1.2"
                  strokeDasharray="2,2"
                  opacity="0.8"
                />
              )}
              <IsoSphereNode
                x={cx}
                y={cy}
                z={1.85}
                radius={6.2}
                color={c.color}
                strokeColor="#FFFFFF"
                label={`C${c.id + 1}`}
                originX={originX}
                originY={originY}
                scaleX={scaleX}
                scaleY={scaleY}
                scaleZ={scaleZ}
              />
            </g>
          );
        })}
      </svg>

      <div className="mt-3 text-xs text-[#A5A5A5] flex items-center gap-4">
        <span>
          Titik Data: <strong className="text-white">{step.points.length}</strong>
        </span>
        <span>
          Centroid: <strong className="text-white">{step.centroids.length}</strong>
        </span>
        <span>
          Inersia (WCSS): <strong className="text-emerald-400">{step.inertia}</strong>
        </span>
      </div>
    </div>
  );
}
