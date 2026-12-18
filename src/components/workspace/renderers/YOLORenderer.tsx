'use client';

import React from 'react';
import type { YOLOParams, YOLOStepState } from '@/lib/algorithms/computer-vision/yolo';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoFloorGrid, isoProject } from '../iso3d';

export function YOLOControls({ params, onChangeParams }: RendererControlsProps<YOLOParams>) {
  return (
    <div className="flex items-center gap-3 text-xs font-mono">
      <label className="flex items-center gap-1.5 text-[#A5A5A5]">
        <span>IoU:</span>
        <select
          value={params.iouThreshold}
          onChange={(e) => onChangeParams({ ...params, iouThreshold: Number(e.target.value) })}
          className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2 py-1 text-xs text-white"
        >
          <option value={0.3}>0.3</option>
          <option value={0.5}>0.5</option>
          <option value={0.7}>0.7</option>
        </select>
      </label>
      <label className="flex items-center gap-1.5 text-[#A5A5A5]">
        <span>Conf:</span>
        <select
          value={params.confThreshold}
          onChange={(e) => onChangeParams({ ...params, confThreshold: Number(e.target.value) })}
          className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2 py-1 text-xs text-white"
        >
          <option value={0.4}>0.4</option>
          <option value={0.6}>0.6</option>
        </select>
      </label>
    </div>
  );
}

export function YOLOCanvas({ step }: RendererCanvasProps<YOLOStepState>) {
  const originX = 210;
  const originY = 55;
  const scaleX = 22;
  const scaleY = 11;
  const scaleZ = 18;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2">
      <svg viewBox="0 0 420 240" className="w-full max-h-[275px]">
        <IsoFloorGrid
          size={step.gridSize}
          divisions={step.gridSize}
          originX={originX}
          originY={originY}
          scaleX={scaleX}
          scaleY={scaleY}
        />

        {/* Layered 3D Isometric Bounding Boxes */}
        {step.boxes.map((box, idx) => {
          const z =
            box.status === 'kept'
              ? 1.1
              : box.status === 'suppressed'
              ? 0.15
              : 0.45 + idx * 0.12;

          const color =
            box.status === 'kept'
              ? '#10B981'
              : box.status === 'suppressed'
              ? '#F43F5E'
              : '#6366F1';

          const p = (x: number, y: number) =>
            isoProject(x, y, z, originX, originY, scaleX, scaleY, scaleZ);

          const [p1x, p1y] = p(box.x1, box.y1);
          const [p2x, p2y] = p(box.x2, box.y1);
          const [p3x, p3y] = p(box.x2, box.y2);
          const [p4x, p4y] = p(box.x1, box.y2);

          return (
            <g key={box.id} opacity={box.status === 'suppressed' ? 0.35 : 0.95}>
              <polygon
                points={`${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y} ${p4x},${p4y}`}
                fill={`${color}22`}
                stroke={color}
                strokeWidth={box.id === step.activeBoxId || box.status === 'kept' ? '2' : '1.2'}
                strokeDasharray={box.status === 'suppressed' ? '3 2' : undefined}
              />
              <text
                x={p1x}
                y={p1y - 4}
                fill={color}
                fontSize="7.5"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {box.id} ({box.confidence})
              </text>
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#A5A5A5] font-mono">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded bg-indigo-500" /> Kandidat Grid 6×6
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded bg-emerald-500" /> Lolos NMS
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded bg-rose-500" /> Dipangkas
        </span>
      </div>
    </div>
  );
}

