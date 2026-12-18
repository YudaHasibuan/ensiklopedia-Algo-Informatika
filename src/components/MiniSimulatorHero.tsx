'use client';

import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, RotateCcw } from 'lucide-react';

interface Node {
  id: number;
  x: number;
  y: number;
  label: string;
}

interface Edge {
  from: number;
  to: number;
  weight: number;
}

export function MiniSimulatorHero() {
  const nodes: Node[] = [
    { id: 1, x: 50, y: 120, label: 'A' },
    { id: 2, x: 140, y: 60, label: 'B' },
    { id: 3, x: 130, y: 190, label: 'C' },
    { id: 4, x: 230, y: 90, label: 'D' },
    { id: 5, x: 220, y: 210, label: 'E' },
    { id: 6, x: 310, y: 140, label: 'F' },
    { id: 7, x: 380, y: 70, label: 'G' },
    { id: 8, x: 390, y: 190, label: 'H' },
  ];

  const edges: Edge[] = [
    { from: 1, to: 2, weight: 4 },
    { from: 1, to: 3, weight: 2 },
    { from: 2, to: 4, weight: 5 },
    { from: 3, to: 5, weight: 6 },
    { from: 2, to: 3, weight: 1 },
    { from: 4, to: 5, weight: 2 },
    { from: 4, to: 6, weight: 3 },
    { from: 5, to: 6, weight: 4 },
    { from: 6, to: 7, weight: 3 },
    { from: 6, to: 8, weight: 2 },
    { from: 7, to: 8, weight: 5 },
  ];

  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Steps sequence of Dijkstra exploration
  const steps = [
    { activeNode: 1, visited: [1], pathEdges: [], desc: 'Inisialisasi simpul awal A (jarak = 0)' },
    { activeNode: 3, visited: [1, 3], pathEdges: [{ from: 1, to: 3 }], desc: 'Relaksasi simpul C via edge A-C (bobot = 2)' },
    { activeNode: 2, visited: [1, 3, 2], pathEdges: [{ from: 1, to: 3 }, { from: 3, to: 2 }], desc: 'Relaksasi simpul B via edge C-B (bobot total = 3)' },
    { activeNode: 4, visited: [1, 3, 2, 4], pathEdges: [{ from: 1, to: 3 }, { from: 3, to: 2 }, { from: 2, to: 4 }], desc: 'Relaksasi simpul D via edge B-D (bobot total = 8)' },
    { activeNode: 5, visited: [1, 3, 2, 4, 5], pathEdges: [{ from: 1, to: 3 }, { from: 3, to: 2 }, { from: 2, to: 4 }, { from: 4, to: 5 }], desc: 'Evaluasi simpul E alternatif rute shortest path' },
    { activeNode: 6, visited: [1, 3, 2, 4, 5, 6], pathEdges: [{ from: 1, to: 3 }, { from: 3, to: 2 }, { from: 2, to: 4 }, { from: 4, to: 6 }], desc: 'Relaksasi simpul F via D-F (bobot total = 11)' },
    { activeNode: 8, visited: [1, 3, 2, 4, 5, 6, 8], pathEdges: [{ from: 1, to: 3 }, { from: 3, to: 2 }, { from: 2, to: 4 }, { from: 4, to: 6 }, { from: 6, to: 8 }], desc: 'Target simpul H tercapai dengan rute optimal A-C-B-D-F-H' },
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1300);
    }
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const activeState = steps[currentStep] || steps[0];

  const isEdgeInPath = (e: Edge) => {
    return activeState.pathEdges.some(
      (pe) =>
        (pe.from === e.from && pe.to === e.to) ||
        (pe.from === e.to && pe.to === e.from)
    );
  };

  return (
    <div className="relative rounded-2xl border border-[#272727] bg-[#141414] p-4 shadow-2xl">
      {/* Top Controls Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#272727] pb-3">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25 transition"
            title={isPlaying ? 'Jeda' : 'Putar'}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setCurrentStep((p) => Math.min(p + 1, steps.length - 1));
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#272727] border border-[#313131] text-white hover:bg-[#313131] transition"
            title="Langkah Berikutnya"
          >
            <SkipForward className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setCurrentStep(0);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#272727] border border-[#313131] text-white hover:bg-[#313131] transition"
            title="Reset"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Step progress & status */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#A5A5A5] font-mono">
            Langkah <strong className="text-white">{currentStep + 1}</strong> / {steps.length}
          </span>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-500/30 font-mono">
            Dijkstra Live
          </span>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0d0d0d] border border-[#222222]">
        <svg viewBox="0 0 440 260" className="h-full w-full">
          {/* Subtle Grid Background */}
          <defs>
            <pattern id="hero-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1c1c1c" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />

          {/* Edges */}
          {edges.map((e, idx) => {
            const nodeA = nodes.find((n) => n.id === e.from)!;
            const nodeB = nodes.find((n) => n.id === e.to)!;
            const active = isEdgeInPath(e);

            return (
              <g key={idx}>
                <line
                  x1={nodeA.x}
                  y1={nodeA.y}
                  x2={nodeB.x}
                  y2={nodeB.y}
                  stroke={active ? '#10B981' : '#272727'}
                  strokeWidth={active ? 3.5 : 1.5}
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />
                <circle
                  cx={(nodeA.x + nodeB.x) / 2}
                  cy={(nodeA.y + nodeB.y) / 2}
                  r="7"
                  fill="#141414"
                  stroke={active ? '#10B981' : '#313131'}
                  strokeWidth="1"
                />
                <text
                  x={(nodeA.x + nodeB.x) / 2}
                  y={(nodeA.y + nodeB.y) / 2 + 3}
                  textAnchor="middle"
                  fill={active ? '#10B981' : '#737373'}
                  fontSize="8"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {e.weight}
                </text>
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((n) => {
            const isVisited = activeState.visited.includes(n.id);
            const isCurrent = activeState.activeNode === n.id;
            const isStart = n.id === 1;
            const isGoal = n.id === 8;

            let fillColor = '#1F1F1F';
            let strokeColor = '#313131';
            let textColor = '#A5A5A5';

            if (isVisited) {
              fillColor = '#142a22';
              strokeColor = '#10B981';
              textColor = '#34D399';
            }
            if (isCurrent) {
              fillColor = '#0c2838';
              strokeColor = '#38BDF8';
              textColor = '#7DD3FC';
            }
            if (isStart && !isVisited) {
              strokeColor = '#10B981';
            }
            if (isGoal && !isVisited) {
              strokeColor = '#F43F5E';
            }

            return (
              <g key={n.id} className="transition-all duration-300 cursor-pointer">
                {isCurrent && (
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="20"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="1.5"
                    opacity="0.4"
                    className="animate-ping"
                  />
                )}
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="14"
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth={isCurrent || isVisited ? '2.5' : '1.5'}
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize="11"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend Overlay */}
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-3 rounded-lg bg-[#141414]/90 border border-[#272727] px-2.5 py-1 text-[10px] font-mono backdrop-blur-md">
          <span className="flex items-center gap-1 text-[#A5A5A5]">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" /> Mulai (A)
          </span>
          <span className="flex items-center gap-1 text-[#A5A5A5]">
            <span className="h-2 w-2 rounded-full bg-[#F43F5E]" /> Target (H)
          </span>
          <span className="flex items-center gap-1 text-[#A5A5A5]">
            <span className="h-2 w-2 rounded-full bg-[#38BDF8]" /> Evaluasi Aktif
          </span>
        </div>
      </div>

      {/* Real-time Step Description Bar */}
      <div className="mt-3 rounded-xl border border-[#272727] bg-[#181818] px-3.5 py-2 flex items-center justify-between text-xs font-mono text-[#A5A5A5]">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
          <span className="text-white font-medium">{activeState.desc}</span>
        </div>
        <span className="text-[#737373] hidden sm:inline">Algoritma Dijkstra Deterministik</span>
      </div>
    </div>
  );
}
