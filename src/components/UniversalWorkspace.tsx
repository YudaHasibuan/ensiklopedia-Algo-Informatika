'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { aStarModule, DOMAIN_METADATA, getAlgorithmById } from '@/lib/algorithms';
import type { AlgorithmModule, BaseStepState } from '@/types/algorithm';
import { ALGORITHM_RENDERERS } from './workspace/renderers';
import { PlaybackControls } from './workspace/PlaybackControls';
import { InspectorPanel } from './workspace/InspectorPanel';

interface UniversalWorkspaceProps {
  algorithmId: string;
}

export function UniversalWorkspace({ algorithmId }: UniversalWorkspaceProps) {
  const algoModule = useMemo(
    () => (getAlgorithmById(algorithmId) ?? aStarModule) as AlgorithmModule<unknown, BaseStepState>,
    [algorithmId]
  );

  const domainMeta = DOMAIN_METADATA[algoModule.domain];
  const renderer = ALGORITHM_RENDERERS[algoModule.id] ?? ALGORITHM_RENDERERS['a-star'];
  const CanvasComponent = renderer.Canvas;
  const ControlsComponent = renderer.Controls;

  const [params, setParams] = useState<unknown>(algoModule.defaultParams);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);

  // Sync defaultParams when switching algorithms
  useEffect(() => {
    setParams(algoModule.defaultParams);
  }, [algoModule]);

  const steps = useMemo(() => {
    return algoModule.generateSteps(params);
  }, [algoModule, params]);

  // Reset playback position when algorithm or params change
  useEffect(() => {
    setCurrentStepIndex(0);
    setIsPlaying(false);
  }, [algorithmId, params]);

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying) return;
    const delay = 1000 / playbackSpeed;
    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, delay);

    return () => clearInterval(timer);
  }, [isPlaying, steps.length, playbackSpeed]);

  const currentStep = steps[currentStepIndex] ?? steps[0];

  return (
    <div className="flex flex-col min-h-screen bg-[#000000] text-white pt-24 sm:pt-28 font-sim-ui">
      {/* Top Workspace Subheader */}
      <header className="border-y border-[#272727] bg-[#181818] px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/simulate"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#313131] bg-[#1F1F1F] text-[#A5A5A5] hover:text-white hover:bg-[#272727] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              title="Kembali ke Katalog Simulasi"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-bold text-white sm:text-xl">{algoModule.name}</h1>
                <span
                  className="rounded-full px-2.5 py-0.5 text-xs font-semibold border font-mono"
                  style={{
                    backgroundColor: `${domainMeta.colorHex}15`,
                    color: domainMeta.colorHex,
                    borderColor: `${domainMeta.colorHex}35`,
                  }}
                >
                  {domainMeta.name}
                </span>
              </div>
              <p className="text-xs text-[#A5A5A5] hidden sm:block mt-0.5">{algoModule.tagline}</p>
            </div>
          </div>

          {/* Quick Meta Stats */}
          <div className="flex items-center gap-2 text-xs shrink-0">
            <span className="rounded-lg bg-[#1F1F1F] px-2.5 py-1 text-[#A5A5A5] border border-[#272727] hidden sm:inline">
              Penemu:{' '}
              <strong className="text-white">
                {algoModule.history.inventors[0]} ({algoModule.history.year})
              </strong>
            </span>
            <span className="hidden md:inline rounded-lg bg-[#1F1F1F] px-2.5 py-1 text-[#A5A5A5] border border-[#272727]">
              Tingkat:{' '}
              <strong className="capitalize" style={{ color: domainMeta.colorHex }}>
                {algoModule.difficulty}
              </strong>
            </span>
          </div>
        </div>
      </header>

      {/* Main Workspace Grid (Split-View) */}
      <main className="mx-auto flex-1 w-full max-w-7xl p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Interactive Canvas Viewport + Playback Controls (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative overflow-hidden flex-1 rounded-2xl border border-[#272727] bg-[#181818] p-4 shadow-xl flex flex-col min-h-[440px]">
            {/* Top Domain Accent Rim (Option 4) */}
            <div
              className="pointer-events-none absolute top-0 left-10 right-10 h-[2px] opacity-85"
              style={{
                background: `linear-gradient(to right, transparent, ${domainMeta.colorHex}, transparent)`,
              }}
            />

            {/* Viewport Header */}
            <div className="flex items-center justify-between border-b border-[#272727] pb-3 mb-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="rounded-lg px-2 py-0.5 text-xs font-mono border"
                  style={{
                    backgroundColor: `${domainMeta.colorHex}15`,
                    color: domainMeta.colorHex,
                    borderColor: `${domainMeta.colorHex}35`,
                  }}
                >
                  {domainMeta.badgeLabel}
                </span>
                <span className="text-xs font-semibold text-white">
                  {algoModule.shortName}
                </span>
              </div>

              {ControlsComponent && (
                <ControlsComponent params={params} onChangeParams={setParams} />
              )}
            </div>

            {/* Modular Canvas Body */}
            <div className="flex-1 w-full flex items-center justify-center overflow-hidden rounded-xl bg-[#000000] p-4 border border-[#272727]">
              <CanvasComponent step={currentStep} />
            </div>
          </div>

          <PlaybackControls
            currentStepIndex={currentStepIndex}
            totalSteps={steps.length}
            isPlaying={isPlaying}
            playbackSpeed={playbackSpeed}
            accentColor={domainMeta.colorHex}
            onReset={() => {
              setIsPlaying(false);
              setCurrentStepIndex(0);
            }}
            onPrev={() => {
              setIsPlaying(false);
              setCurrentStepIndex((prev) => Math.max(0, prev - 1));
            }}
            onTogglePlay={() => setIsPlaying((prev) => !prev)}
            onNext={() => {
              setIsPlaying(false);
              setCurrentStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
            }}
            onScrub={(idx) => {
              setIsPlaying(false);
              setCurrentStepIndex(idx);
            }}
            onChangeSpeed={setPlaybackSpeed}
          />
        </div>

        {/* Right Side: Structured Inspector Panel (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <InspectorPanel
            module={algoModule}
            currentStep={currentStep}
            currentStepIndex={currentStepIndex}
            totalSteps={steps.length}
            accentColor={domainMeta.colorHex}
          />
        </div>
      </main>
    </div>
  );
}
