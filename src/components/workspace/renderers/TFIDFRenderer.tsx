'use client';

import React from 'react';
import type { TFIDFParams, TFIDFStepState } from '@/lib/algorithms/nlp/tfidf';
import type { RendererCanvasProps, RendererControlsProps } from '../types';
import { IsoBlock, isoProject } from '../iso3d';

export function TFIDFControls({ params, onChangeParams }: RendererControlsProps<TFIDFParams>) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <label className="flex items-center gap-1.5 cursor-pointer text-[#A5A5A5] hover:text-white text-xs">
        <input
          type="checkbox"
          checked={params.removeStopwords}
          onChange={(e) => onChangeParams({ ...params, removeStopwords: e.target.checked })}
          className="rounded border-[#313131] bg-[#1F1F1F] text-purple-500 focus:ring-0"
        />
        <span>Filter Stopwords</span>
      </label>
    </div>
  );
}

export function TFIDFCanvas({ step }: RendererCanvasProps<TFIDFStepState>) {
  const topWeights = [...step.weightsTable]
    .sort((a, b) => b.tfidf - a.tfidf)
    .slice(0, 6);
  const maxWeight = Math.max(0.1, ...topWeights.map((w) => w.tfidf));

  return (
    <div className="w-full h-full flex flex-col gap-3 justify-center text-xs">
      <div className="space-y-2">
        {step.documents.map((doc) => (
          <div
            key={doc.id}
            className="rounded-lg border border-[#272727] bg-[#181818] p-2.5 text-[#CCCCCC]"
          >
            <div className="text-xs text-purple-400 font-semibold font-mono mb-1">
              DOKUMEN #{doc.id}
            </div>
            <p className="text-xs leading-relaxed">{doc.text}</p>
            {doc.tokens.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1">
                {doc.tokens.map((tok, tIdx) => (
                  <span
                    key={tIdx}
                    className="rounded bg-purple-500/15 border border-purple-500/30 px-1.5 py-0.5 text-xs text-purple-300 font-mono"
                  >
                    {tok}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 3D Isometric TF-IDF Weight Towers */}
      {topWeights.length > 0 && (
        <div className="rounded-lg border border-[#272727] bg-[#181818] p-2">
          <div className="text-xs font-mono text-purple-400 px-1">
            Pilar 3D Bobot TF-IDF Tertinggi
          </div>
          <svg viewBox="0 0 420 120" className="w-full max-h-[125px]">
            {topWeights.map((w, idx) => {
              const h = Math.max(0.25, (w.tfidf / maxWeight) * 2.1);
              const x = idx * 1.3;
              const [lx, ly] = isoProject(x + 0.4, 0.4, h + 0.35, 115, 82, 20, 9, 24);
              return (
                <g key={w.term}>
                  <IsoBlock
                    x={x}
                    y={0}
                    w={0.8}
                    d={0.8}
                    h={h}
                    topColor={w.isHighlighted ? '#A78BFA' : '#8B5CF6'}
                    leftColor="#7C3AED"
                    rightColor="#5B21B6"
                    strokeColor="#C4B5FD"
                    originX={115}
                    originY={82}
                    scaleX={20}
                    scaleY={9}
                    scaleZ={24}
                  />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    fill="#DDD6FE"
                    fontSize="7"
                    fontFamily="monospace"
                  >
                    {w.term} ({w.tfidf})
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
