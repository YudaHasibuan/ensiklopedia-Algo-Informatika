'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, RotateCcw } from 'lucide-react';
import { IsoFloorGrid, isoProject } from './workspace/iso3d';
import { FLUID_EASE } from './MotionPrimitives';

interface GraphNode {
  id: number;
  x: number; // 0..10 isometric plane
  y: number; // 0..10 isometric plane
  z: number; // elevation
  label: string;
}

interface Edge {
  from: number;
  to: number;
  weight: number;
}

export function MiniSimulatorHero() {
  const nodes: GraphNode[] = [
    { id: 1, x: 1.4, y: 5.0, z: 1.15, label: 'A' },
    { id: 2, x: 3.3, y: 2.2, z: 1.35, label: 'B' },
    { id: 3, x: 3.2, y: 7.4, z: 1.1, label: 'C' },
    { id: 4, x: 5.4, y: 3.0, z: 1.45, label: 'D' },
    { id: 5, x: 5.2, y: 7.8, z: 1.05, label: 'E' },
    { id: 6, x: 7.0, y: 5.2, z: 1.35, label: 'F' },
    { id: 7, x: 8.6, y: 2.6, z: 1.5, label: 'G' },
    { id: 8, x: 8.7, y: 7.4, z: 1.25, label: 'H' },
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
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1300);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const activeState = steps[currentStep] || steps[0];

  const isEdgeInPath = (e: Edge) =>
    activeState.pathEdges.some(
      (pe) =>
        (pe.from === e.from && pe.to === e.to) ||
        (pe.from === e.to && pe.to === e.from)
    );

  const originX = 220;
  const originY = 48;
  const scaleX = 18;
  const scaleY = 9;
  const scaleZ = 18;

  const projectNode = (n: GraphNode) => ({
    floor: isoProject(n.x, n.y, 0, originX, originY, scaleX, scaleY, scaleZ),
    top: isoProject(n.x, n.y, n.z, originX, originY, scaleX, scaleY, scaleZ),
  });

  return (
    <div className="relative flex flex-col gap-3 font-sim-ui">
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-[#38BDF8] border border-sky-500/35 hover:bg-sky-500/25 transition-colors active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            title={isPlaying ? 'Jeda' : 'Putar'}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setCurrentStep((p) => Math.min(p + 1, steps.length - 1));
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#272727] border border-[#313131] text-white hover:bg-[#313131] transition-colors active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            title="Langkah Berikutnya"
          >
            <SkipForward className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setCurrentStep(0);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#272727] border border-[#313131] text-white hover:bg-[#313131] transition-colors active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            title="Reset"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="font-sim-mono text-[#A5A5A5]">
            Langkah <strong className="text-white">{currentStep + 1}</strong> / {steps.length}
          </span>
          <span className="rounded-full bg-sky-500/10 px-2.5 py-0.5 font-sim-mono text-xs text-[#38BDF8] border border-sky-500/25">
            3D Isometric
          </span>
        </div>
      </div>

      {/* 3D Isometric SVG Canvas */}
      <div className="relative rounded-xl border border-[#272727] bg-[#000000] overflow-hidden">
        <svg viewBox="0 0 440 245" className="w-full max-h-[270px]">
          <IsoFloorGrid
            size={10}
            divisions={5}
            originX={originX}
            originY={originY}
            scaleX={scaleX}
            scaleY={scaleY}
          />

          {/* Edges connecting elevated 3D nodes */}
          {edges.map((e, idx) => {
            const nFrom = nodes.find((n) => n.id === e.from)!;
            const nTo = nodes.find((n) => n.id === e.to)!;
            const p1 = projectNode(nFrom).top;
            const p2 = projectNode(nTo).top;
            const inPath = isEdgeInPath(e);
            const midX = (p1[0] + p2[0]) / 2;
            const midY = (p1[1] + p2[1]) / 2;

            return (
              <g key={idx}>
                <line
                  x1={p1[0]}
                  y1={p1[1]}
                  x2={p2[0]}
                  y2={p2[1]}
                  stroke="#272727"
                  strokeWidth="1.4"
                />
                {inPath && (
                  <motion.line
                    x1={p1[0]}
                    y1={p1[1]}
                    x2={p2[0]}
                    y2={p2[1]}
                    stroke="#38BDF8"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.55, ease: FLUID_EASE }}
                  />
                )}
                <circle
                  cx={midX}
                  cy={midY}
                  r="7"
                  fill="#181818"
                  stroke={inPath ? '#38BDF8' : '#313131'}
                  strokeWidth="1"
                />
                <text
                  x={midX}
                  y={midY + 3}
                  textAnchor="middle"
                  fill={inPath ? '#7DD3FC' : '#A5A5A5'}
                  fontSize="7.5"
                  fontFamily="monospace"
                >
                  {e.weight}
                </text>
              </g>
            );
          })}

          {/* Elevated 3D Nodes */}
          {nodes
            .slice()
            .sort((a, b) => a.x + a.y - (b.x + b.y))
            .map((node) => {
              const { floor, top } = projectNode(node);
              const isStart = node.id === 1;
              const isTarget = node.id === 8;
              const isActive = activeState.activeNode === node.id;
              const isVisited = activeState.visited.includes(node.id);

              let fill = '#181818';
              let stroke = '#313131';
              let textColor = '#A5A5A5';

              if (isStart) {
                fill = '#10B981';
                stroke = '#6EE7B7';
                textColor = '#000000';
              } else if (isTarget) {
                fill = '#F43F5E';
                stroke = '#FDA4AF';
                textColor = '#FFFFFF';
              } else if (isActive) {
                fill = '#38BDF8';
                stroke = '#FFFFFF';
                textColor = '#000000';
              } else if (isVisited) {
                fill = '#1F1F1F';
                stroke = '#38BDF8';
                textColor = '#FFFFFF';
              }

              return (
                <g key={node.id}>
                  {/* Vertical projection stem */}
                  <line
                    x1={floor[0]}
                    y1={floor[1]}
                    x2={top[0]}
                    y2={top[1]}
                    stroke={isActive ? '#38BDF8' : '#313131'}
                    strokeWidth="0.9"
                    strokeDasharray="2 2"
                    opacity="0.7"
                  />
                  <circle cx={floor[0]} cy={floor[1]} r="2.2" fill={stroke} opacity="0.45" />

                  {isActive && (
                    <motion.circle
                      cx={top[0]}
                      cy={top[1]}
                      r="15"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="1.4"
                      initial={{ scale: 0.7, opacity: 0.9 }}
                      animate={{ scale: 1.35, opacity: 0 }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}

                  <motion.circle
                    cx={top[0]}
                    cy={top[1]}
                    r={isActive ? 10.5 : 9}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isActive ? 2 : 1.4}
                    animate={{ scale: isActive ? 1.08 : 1 }}
                    transition={{ duration: 0.35, ease: FLUID_EASE }}
                  />
                  <text
                    x={top[0]}
                    y={top[1] + 3.2}
                    textAnchor="middle"
                    fill={textColor}
                    fontSize="8.5"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
        </svg>

        {/* Legend inside canvas bottom-right */}
        <div className="flex flex-wrap items-center justify-end gap-3 px-3 py-1.5 border-t border-[#272727] bg-[#181818]/80 text-xs text-[#A5A5A5]">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" /> Mulai (A)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#F43F5E]" /> Target (H)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#38BDF8]" /> Evaluasi Aktif
          </span>
        </div>
      </div>

      {/* Live Step Description Bar with Framer Motion AnimatePresence */}
      <div className="rounded-lg border border-[#272727] bg-[#1F1F1F] px-3 py-2 flex items-center justify-between gap-2 text-xs overflow-hidden">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#38BDF8]" />
          <AnimatePresence mode="wait">
            <motion.span
              key={currentStep}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: FLUID_EASE }}
              className="text-white font-sim-mono truncate"
            >
              {activeState.desc}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="text-[#A5A5A5] font-sim-mono hidden sm:inline shrink-0">
          Dijkstra 3D
        </span>
      </div>
    </div>
  );
}
