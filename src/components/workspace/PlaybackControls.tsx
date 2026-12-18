'use client';

import React from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';

interface PlaybackControlsProps {
  currentStepIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  playbackSpeed: number;
  accentColor: string;
  onReset: () => void;
  onPrev: () => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onScrub: (stepIndex: number) => void;
  onChangeSpeed: (speed: number) => void;
}

export function PlaybackControls({
  currentStepIndex,
  totalSteps,
  isPlaying,
  playbackSpeed,
  accentColor,
  onReset,
  onPrev,
  onTogglePlay,
  onNext,
  onScrub,
  onChangeSpeed,
}: PlaybackControlsProps) {
  return (
    <div className="rounded-2xl border border-[#272727] bg-[#181818] p-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Playback Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={onReset}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#272727] text-[#A5A5A5] hover:text-white hover:bg-[#313131] transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          title="Kembali ke Awal"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          onClick={onPrev}
          disabled={currentStepIndex === 0}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#272727] text-[#A5A5A5] hover:text-white hover:bg-[#313131] transition-colors active:scale-[0.98] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          title="Langkah Sebelumnya"
        >
          <SkipBack className="h-4 w-4" />
        </button>
        <button
          onClick={onTogglePlay}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-black font-bold transition-transform hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          style={{
            backgroundColor: accentColor,
            boxShadow: `0 6px 20px ${accentColor}40`,
          }}
          title={isPlaying ? 'Jeda' : 'Jalankan'}
        >
          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
        </button>
        <button
          onClick={onNext}
          disabled={currentStepIndex >= totalSteps - 1}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#272727] text-[#A5A5A5] hover:text-white hover:bg-[#313131] transition-colors active:scale-[0.98] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          title="Langkah Berikutnya"
        >
          <SkipForward className="h-4 w-4" />
        </button>
      </div>

      {/* Timeline Scrubber Slider */}
      <div className="flex-1 w-full flex items-center gap-3">
        <span className="text-xs font-mono text-[#A5A5A5] whitespace-nowrap">
          Langkah <strong className="text-white">{currentStepIndex + 1}</strong> / {totalSteps}
        </span>
        <input
          type="range"
          min="0"
          max={Math.max(0, totalSteps - 1)}
          value={currentStepIndex}
          onChange={(e) => onScrub(Number(e.target.value))}
          className="w-full h-2 rounded-lg bg-[#272727] cursor-pointer"
          style={{ accentColor }}
        />
      </div>

      {/* Speed Presets */}
      <div className="flex items-center gap-1 text-xs">
        {[0.5, 1, 2].map((spd) => {
          const isActive = playbackSpeed === spd;
          return (
            <button
              key={spd}
              onClick={() => onChangeSpeed(spd)}
              className="px-2.5 py-1 rounded-lg font-mono font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              style={
                isActive
                  ? {
                      backgroundColor: `${accentColor}20`,
                      color: accentColor,
                      border: `1px solid ${accentColor}45`,
                    }
                  : {
                      backgroundColor: '#272727',
                      color: '#A5A5A5',
                      border: '1px solid transparent',
                    }
              }
            >
              {spd}x
            </button>
          );
        })}
      </div>
    </div>
  );
}

