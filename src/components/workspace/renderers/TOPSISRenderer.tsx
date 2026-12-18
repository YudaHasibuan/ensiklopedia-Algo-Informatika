'use client';

import React from 'react';
import type { TOPSISParams, TOPSISStepState } from '@/lib/algorithms/spk/topsis';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoBlock, isoProject } from '../iso3d';

export function TOPSISControls({ params, onChangeParams }: RendererControlsProps<TOPSISParams>) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <select
        value={params.preset}
        onChange={(e) => onChangeParams({ preset: e.target.value as 'vendor' | 'beasiswa' })}
        className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2.5 py-1 text-xs text-white"
      >
        <option value="vendor">Studi: Vendor Cloud</option>
        <option value="beasiswa">Studi: Seleksi Beasiswa</option>
      </select>
    </div>
  );
}

export function TOPSISCanvas({ step }: RendererCanvasProps<TOPSISStepState>) {
  const showWeighted = step.phase !== 'raw';
  const showIdeal = step.phase === 'ideal' || step.phase === 'rank';
  const showRank = step.phase === 'rank';
  const sortedResults = [...step.results].sort((a, b) => a.rank - b.rank);

  return (
    <div className="w-full h-full flex flex-col gap-3 justify-center text-xs">
      <div className="overflow-x-auto rounded-lg border border-[#272727] bg-[#181818] p-3">
        <table className="w-full text-left font-mono text-xs">
          <thead className="text-[#A5A5A5] border-b border-[#272727]">
            <tr>
              <th className="pb-2 pr-3">Alternatif</th>
              {step.criteria.map((c) => (
                <th key={c.id} className="pb-2 px-2">
                  {c.id} ({c.weight})
                </th>
              ))}
              {showRank && <th className="pb-2 px-2 text-emerald-400">D+</th>}
              {showRank && <th className="pb-2 px-2 text-rose-400">D-</th>}
              {showRank && <th className="pb-2 pl-2 text-white">V_i</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#272727]">
            {step.alternatives.map((alt, i) => {
              const res = step.results.find((r) => r.id === alt.id);
              const isBest = showRank && res?.rank === 1;
              return (
                <tr key={alt.id} className={isBest ? 'bg-rose-500/10' : ''}>
                  <td className="py-1.5 pr-3 font-semibold text-white whitespace-nowrap">{alt.name}</td>
                  {alt.values.map((v, j) => (
                    <td key={j} className="py-1.5 px-2">
                      <span className="text-[#A5A5A5]">{v}</span>
                      {showWeighted && (
                        <span className="block text-rose-300">{step.weightedMatrix[i]?.[j]?.toFixed(3)}</span>
                      )}
                    </td>
                  ))}
                  {showRank && res && (
                    <>
                      <td className="py-1.5 px-2 text-emerald-400">{res.dPlus}</td>
                      <td className="py-1.5 px-2 text-rose-400">{res.dMinus}</td>
                      <td className="py-1.5 pl-2 font-bold text-white">
                        {res.preference} <span className="text-rose-400">(#{res.rank})</span>
                      </td>
                    </>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showIdeal && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2 text-emerald-300">
            <strong>A+:</strong> [{step.idealPlus.map((v) => v.toFixed(3)).join(', ')}]
          </div>
          <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300">
            <strong>A-:</strong> [{step.idealMinus.map((v) => v.toFixed(3)).join(', ')}]
          </div>
        </div>
      )}

      {showRank && (
        <div className="rounded-lg border border-[#272727] bg-[#181818] p-2">
          <svg viewBox="0 0 380 120" className="w-full max-h-[125px]">
            {sortedResults.map((res, i) => {
              const h = Math.max(0.3, res.preference * 2.1);
              const x = i * 1.45;
              const isBest = res.rank === 1;
              const [lx, ly] = isoProject(x + 0.44, 0.44, h + 0.35, 130, 80, 22, 10, 24);
              return (
                <g key={res.id}>
                  <IsoBlock
                    x={x}
                    y={0}
                    w={0.85}
                    d={0.85}
                    h={h}
                    topColor={isBest ? '#F43F5E' : '#3F3F46'}
                    leftColor={isBest ? '#E11D48' : '#27272A'}
                    rightColor={isBest ? '#BE123C' : '#18181B'}
                    strokeColor={isBest ? '#FDA4AF' : '#52525B'}
                    originX={130}
                    originY={80}
                    scaleX={22}
                    scaleY={10}
                    scaleZ={24}
                  />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    fill={isBest ? '#FDA4AF' : '#A5A5A5'}
                    fontSize="8"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    #{res.rank} {res.id} ({res.preference})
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
