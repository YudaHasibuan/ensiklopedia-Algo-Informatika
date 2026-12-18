'use client';

import React from 'react';
import type { SAWParams, SAWStepState } from '@/lib/algorithms/spk/saw';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoBlock, isoProject } from '../iso3d';

export function SAWControls({ params, onChangeParams }: RendererControlsProps<SAWParams>) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <select
        value={params.preset}
        onChange={(e) => onChangeParams({ ...params, preset: e.target.value as 'laptop' | 'karyawan' })}
        className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2 py-1 text-xs text-white"
      >
        <option value="laptop">Studi: Pilih Laptop</option>
        <option value="karyawan">Studi: Karyawan Terbaik</option>
      </select>
      <button
        onClick={() =>
          onChangeParams({
            ...params,
            weightProfile: params.weightProfile === 'balanced' ? 'cost_focus' : 'balanced',
          })
        }
        className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2.5 py-1 text-xs text-rose-400 hover:text-white transition-colors"
      >
        {params.weightProfile === 'balanced' ? 'Bobot: Seimbang' : 'Bobot: Hemat Biaya'}
      </button>
    </div>
  );
}

export function SAWCanvas({ step }: RendererCanvasProps<SAWStepState>) {
  const showNorm = step.phase !== 'raw';
  const showRank = step.phase === 'rank';
  const sortedScores = [...step.scores].sort((a, b) => a.rank - b.rank);

  return (
    <div className="w-full h-full flex flex-col gap-3 justify-center text-xs">
      {/* Decision & Normalization Matrix */}
      <div className="overflow-x-auto rounded-lg border border-[#272727] bg-[#181818] p-3">
        <table className="w-full text-left font-mono text-xs">
          <thead className="text-[#A5A5A5] border-b border-[#272727]">
            <tr>
              <th className="pb-2 pr-3">Alternatif</th>
              {step.criteria.map((c, idx) => (
                <th
                  key={c.id}
                  className={`pb-2 px-2 ${
                    step.activeCriterionIndex === idx ? 'text-rose-400 font-bold' : ''
                  }`}
                >
                  <div>{c.id} ({c.weight})</div>
                  <div className="text-xs text-[#7A7A7A] uppercase">{c.type}</div>
                </th>
              ))}
              {showRank && <th className="pb-2 pl-2 text-rose-400">Skor V_i</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#272727]">
            {step.alternatives.map((alt, i) => {
              const scoreObj = step.scores.find((s) => s.id === alt.id);
              const isWinner = showRank && scoreObj?.rank === 1;
              return (
                <tr key={alt.id} className={isWinner ? 'bg-rose-500/10' : ''}>
                  <td className="py-1.5 pr-3 font-semibold text-white whitespace-nowrap">{alt.name}</td>
                  {alt.values.map((val, j) => {
                    const normVal = step.normalizedMatrix[i]?.[j] ?? 0;
                    return (
                      <td key={j} className="py-1.5 px-2">
                        <span className="text-[#A5A5A5]">{val}</span>
                        {showNorm && normVal > 0 && (
                          <span className="block text-rose-300 font-semibold">R: {normVal}</span>
                        )}
                      </td>
                    );
                  })}
                  {showRank && scoreObj && (
                    <td className="py-1.5 pl-2 font-bold text-rose-400">
                      {scoreObj.score} <span className="text-[#A5A5A5]">(#{scoreObj.rank})</span>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 3D Isometric Ranking Towers */}
      {showRank && (
        <div className="rounded-lg border border-[#272727] bg-[#181818] p-2">
          <svg viewBox="0 0 380 135" className="w-full max-h-[140px]">
            {sortedScores.map((item, i) => {
              const h = Math.max(0.35, item.score * 2.3);
              const x = i * 1.45;
              const isWinner = item.rank === 1;
              const [lx, ly] = isoProject(x + 0.44, 0.44, h + 0.35, 130, 88, 22, 10, 26);
              return (
                <g key={item.id}>
                  <IsoBlock
                    x={x}
                    y={0}
                    w={0.85}
                    d={0.85}
                    h={h}
                    topColor={isWinner ? '#F43F5E' : '#3F3F46'}
                    leftColor={isWinner ? '#E11D48' : '#27272A'}
                    rightColor={isWinner ? '#BE123C' : '#18181B'}
                    strokeColor={isWinner ? '#FDA4AF' : '#52525B'}
                    originX={130}
                    originY={88}
                    scaleX={22}
                    scaleY={10}
                    scaleZ={26}
                  />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    fill={isWinner ? '#FDA4AF' : '#A5A5A5'}
                    fontSize="8"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    #{item.rank} {item.id} ({item.score})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
}
