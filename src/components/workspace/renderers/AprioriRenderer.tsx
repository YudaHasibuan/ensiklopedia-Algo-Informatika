'use client';

import React from 'react';
import type { AprioriParams, AprioriStepState } from '@/lib/algorithms/data-mining/apriori';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoBlock, isoProject } from '../iso3d';

export function AprioriControls({ params, onChangeParams }: RendererControlsProps<AprioriParams>) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <label className="flex items-center gap-1.5 text-[#A5A5A5]">
        <span>MinSup:</span>
        <select
          value={params.minSupport}
          onChange={(e) => onChangeParams({ ...params, minSupport: Number(e.target.value) })}
          className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2 py-1 text-xs text-white"
        >
          <option value={0.33}>33%</option>
          <option value={0.5}>50%</option>
          <option value={0.67}>67%</option>
        </select>
      </label>
      <label className="flex items-center gap-1.5 text-[#A5A5A5]">
        <span>MinConf:</span>
        <select
          value={params.minConfidence}
          onChange={(e) => onChangeParams({ ...params, minConfidence: Number(e.target.value) })}
          className="rounded-lg bg-[#1F1F1F] border border-[#313131] px-2 py-1 text-xs text-white"
        >
          <option value={0.5}>50%</option>
          <option value={0.65}>65%</option>
          <option value={0.8}>80%</option>
        </select>
      </label>
    </div>
  );
}

export function AprioriCanvas({ step }: RendererCanvasProps<AprioriStepState>) {
  const visibleCandidates = step.candidates.slice(0, 6);

  return (
    <div className="w-full h-full flex flex-col gap-3 justify-center text-xs">
      {/* Transactions Preview */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {step.transactions.map((t) => (
          <div key={t.id} className="rounded-lg border border-[#272727] bg-[#181818] p-2">
            <span className="font-mono text-emerald-400 font-bold">{t.id}: </span>
            <span className="text-[#CCCCCC]">{t.items.join(', ')}</span>
          </div>
        ))}
      </div>

      {/* 3D Support Pillars for Candidate Itemsets */}
      {visibleCandidates.length > 0 && (
        <div className="rounded-lg border border-[#272727] bg-[#181818] p-2">
          <div className="text-xs font-mono text-[#A5A5A5] px-1">
            Pilar 3D Support C{step.currentK} → L{step.currentK}
          </div>
          <svg viewBox="0 0 420 125" className="w-full max-h-[130px]">
            {visibleCandidates.map((c, idx) => {
              const h = Math.max(0.25, c.support * 2.3);
              const x = idx * 1.3;
              const [lx, ly] = isoProject(x + 0.4, 0.4, h + 0.35, 115, 84, 20, 9, 24);
              return (
                <g key={idx}>
                  <IsoBlock
                    x={x}
                    y={0}
                    w={0.8}
                    d={0.8}
                    h={h}
                    topColor={c.passed ? '#10B981' : '#27272A'}
                    leftColor={c.passed ? '#059669' : '#18181B'}
                    rightColor={c.passed ? '#047857' : '#09090B'}
                    strokeColor={c.passed ? '#34D399' : '#3F3F46'}
                    opacity={c.passed ? 1 : 0.55}
                    originX={115}
                    originY={84}
                    scaleX={20}
                    scaleY={9}
                    scaleZ={24}
                  />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    fill={c.passed ? '#6EE7B7' : '#7A7A7A'}
                    fontSize="7"
                    fontFamily="monospace"
                  >
                    {c.items.join('+')} ({(c.support * 100).toFixed(0)}%)
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* Association Rules */}
      {step.phase === 'rules' && (
        <div className="rounded-lg border border-[#272727] bg-[#181818] p-3 space-y-2">
          <div className="text-xs font-mono text-emerald-400 font-semibold">
            Aturan Asosiasi Terpilih ({step.rules.length})
          </div>
          {step.rules.length === 0 ? (
            <p className="text-[#A5A5A5]">Tidak ada aturan yang memenuhi ambang min_support &amp; min_confidence.</p>
          ) : (
            <div className="space-y-1.5 max-h-28 overflow-y-auto font-mono">
              {step.rules.map((r, idx) => (
                <div
                  key={idx}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#000000] border border-[#272727] px-3 py-1.5"
                >
                  <span className="text-white font-semibold">
                    {r.antecedent.join(', ')} ⇒ {r.consequent.join(', ')}
                  </span>
                  <span className="text-[#A5A5A5]">
                    Sup: {(r.support * 100).toFixed(0)}% | Conf: {(r.confidence * 100).toFixed(0)}% |{' '}
                    <strong className="text-emerald-400">Lift: {r.lift}</strong>
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
