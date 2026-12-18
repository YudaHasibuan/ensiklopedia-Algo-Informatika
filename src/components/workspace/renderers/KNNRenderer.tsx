'use client';

import React from 'react';
import type { KNNParams, KNNStepState } from '@/lib/algorithms/machine-learning/knn';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoFloorGrid, IsoSphereNode, isoProject } from '../iso3d';

export function KNNControls({ params, onChangeParams }: RendererControlsProps<KNNParams>) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-[#A5A5A5]">Nilai k:</span>
      <div className="flex items-center gap-1">
        {[1, 3, 5, 7].map((kVal) => (
          <button
            key={kVal}
            onClick={() => onChangeParams({ ...params, k: kVal })}
            className={`px-2.5 py-0.5 rounded-md text-xs font-semibold transition-colors ${
              params.k === kVal ? 'bg-amber-500 text-black' : 'bg-[#1F1F1F] text-[#A5A5A5] hover:text-white'
            }`}
          >
            {kVal}
          </button>
        ))}
      </div>
    </div>
  );
}

export function KNNCanvas({ step }: RendererCanvasProps<KNNStepState>) {
  const originX = 210;
  const originY = 48;
  const scaleX = 16;
  const scaleY = 8;
  const scaleZ = 18;

  const qx = (step.queryPoint.x / 100) * 10;
  const qy = ((100 - step.queryPoint.y) / 100) * 10;
  const qFloor = isoProject(qx, qy, 0, originX, originY, scaleX, scaleY, scaleZ);
  const qTop = isoProject(qx, qy, 1.75, originX, originY, scaleX, scaleY, scaleZ);

  const sortedTrain = [...step.trainingPoints].sort((a, b) => a.x + a.y - (b.x + b.y));

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <svg viewBox="0 0 420 245" className="w-full max-h-[300px]">
        <IsoFloorGrid size={10} divisions={5} originX={originX} originY={originY} scaleX={scaleX} scaleY={scaleY} />

        {step.radius > 0 && (
          <ellipse
            cx={qFloor[0]}
            cy={qFloor[1]}
            rx={(step.radius / 100) * 10 * scaleX * 1.15}
            ry={(step.radius / 100) * 10 * scaleY * 1.15}
            fill="rgba(56, 189, 248, 0.08)"
            stroke="#38BDF8"
            strokeWidth="1"
            strokeDasharray="3,2"
          />
        )}

        {step.selectedNeighbors.map((nbr) => {
          const nTop = isoProject(
            (nbr.x / 100) * 10,
            ((100 - nbr.y) / 100) * 10,
            1.15,
            originX,
            originY,
            scaleX,
            scaleY,
            scaleZ
          );
          return (
            <line
              key={`line-${nbr.id}`}
              x1={qTop[0]}
              y1={qTop[1]}
              x2={nTop[0]}
              y2={nTop[1]}
              stroke="#38BDF8"
              strokeWidth="1.2"
              strokeDasharray="3,2"
            />
          );
        })}

        {sortedTrain.map((p) => {
          const isClsA = p.label === 'A';
          const color = isClsA ? '#38BDF8' : '#F59E0B';
          return (
            <IsoSphereNode
              key={p.id}
              x={(p.x / 100) * 10}
              y={((100 - p.y) / 100) * 10}
              z={p.isNeighbor ? 1.15 : 0.75}
              radius={p.isNeighbor ? 5 : 4}
              color={color}
              strokeColor={p.isNeighbor ? '#FFFFFF' : '#181818'}
              label={p.isNeighbor ? p.label : undefined}
              originX={originX}
              originY={originY}
              scaleX={scaleX}
              scaleY={scaleY}
              scaleZ={scaleZ}
            />
          );
        })}

        <IsoSphereNode
          x={qx}
          y={qy}
          z={1.75}
          radius={6.5}
          color={
            step.predictedClass === 'A'
              ? '#38BDF8'
              : step.predictedClass === 'B'
              ? '#F59E0B'
              : '#10B981'
          }
          strokeColor="#FFFFFF"
          label="?"
          originX={originX}
          originY={originY}
          scaleX={scaleX}
          scaleY={scaleY}
          scaleZ={scaleZ}
        />
      </svg>

      <div className="mt-3 text-xs text-[#A5A5A5] flex flex-wrap items-center justify-center gap-4">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-sky-400" />
          Kelas A: <strong className="text-white">{step.votes.classA}</strong>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          Kelas B: <strong className="text-white">{step.votes.classB}</strong>
        </span>
        {step.predictedClass && (
          <span className="rounded-lg bg-emerald-500/20 px-2.5 py-0.5 text-emerald-400 font-semibold border border-emerald-500/30">
            Hasil Prediksi: Kelas {step.predictedClass}
          </span>
        )}
      </div>
    </div>
  );
}
