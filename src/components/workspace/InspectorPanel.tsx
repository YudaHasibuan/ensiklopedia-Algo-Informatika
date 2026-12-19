'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sliders,
  Code2,
  History,
  HelpCircle,
  Sparkles,
  CheckCircle2,
  XCircle,
  PlaySquare,
  ExternalLink,
} from 'lucide-react';
import type { AlgorithmModule, BaseStepState } from '@/types/algorithm';
import { YOUTUBE_REFERENCES } from '@/lib/algorithms/youtubeReferences';
import { FLUID_EASE } from '@/components/MotionPrimitives';

type InspectorTab = 'steps' | 'code' | 'history' | 'quiz' | 'video';

interface InspectorPanelProps {
  module: AlgorithmModule<any, any>;
  currentStep: BaseStepState;
  currentStepIndex: number;
  totalSteps: number;
  accentColor: string;
}

export function InspectorPanel({
  module,
  currentStep,
  currentStepIndex,
  totalSteps,
  accentColor,
}: InspectorPanelProps) {
  const [activeTab, setActiveTab] = useState<InspectorTab>('steps');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showQuizResults, setShowQuizResults] = useState<boolean>(false);

  const tabs: { id: InspectorTab; label: string; icon: typeof Sliders }[] = [
    { id: 'steps', label: 'Langkah', icon: Sliders },
    { id: 'code', label: 'Pseudocode', icon: Code2 },
    { id: 'history', label: 'Sejarah & Alur', icon: History },
    { id: 'quiz', label: `Kuis (${module.quizzes.length})`, icon: HelpCircle },
    { id: 'video', label: 'Video', icon: PlaySquare },
  ];

  const handleSelectQuiz = (qId: string, optionIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  return (
    <div className="rounded-2xl border border-[#272727] bg-[#181818] shadow-xl flex flex-col h-full overflow-hidden">
      {/* Tabs Header with Framer Motion layoutId */}
      <div className="flex items-center border-b border-[#272727] bg-[#1F1F1F] p-1.5 gap-1 text-xs font-medium overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                isActive ? 'text-white' : 'text-[#A5A5A5] hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="workspaceInspectorTab"
                  transition={{ duration: 0.35, ease: FLUID_EASE }}
                  className="absolute inset-0 rounded-lg bg-[#181818] border border-[#313131]"
                />
              )}
              <Icon className="h-3.5 w-3.5 relative z-10" style={isActive ? { color: accentColor } : undefined} />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="p-4 flex-1 overflow-y-auto max-h-[580px]">
        {/* TAB 1: STEPS EXPLANATION & MATH */}
        {activeTab === 'steps' && (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-4">
              <div className="flex items-center justify-between text-xs text-[#A5A5A5] mb-1.5">
                <span className="font-semibold font-mono" style={{ color: accentColor }}>
                  Langkah {currentStepIndex + 1} dari {totalSteps}
                </span>
                {currentStep.isTerminal && (
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-xs font-semibold text-emerald-300 border border-emerald-500/30">
                    Selesai
                  </span>
                )}
              </div>
              <h3 className="text-sm font-bold text-white">{currentStep.title}</h3>
              <p className="mt-2 text-xs text-[#CCCCCC] leading-relaxed">{currentStep.description}</p>
            </div>

            {currentStep.mathCalculations && (
              <div className="rounded-xl border border-[#272727] bg-[#000000] p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A5A5A5] mb-3 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" style={{ color: accentColor }} />
                  Rincian Perhitungan Matematis
                </h4>
                <div className="space-y-1.5 text-xs font-mono">
                  {Object.entries(currentStep.mathCalculations).map(([key, val]) => (
                    <div key={key} className="flex justify-between items-center py-1.5 border-b border-[#1F1F1F]">
                      <span className="text-[#A5A5A5]">{key}:</span>
                      <span className="font-semibold text-white">{String(val)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SYNCHRONIZED PSEUDOCODE */}
        {activeTab === 'code' && (
          <div className="space-y-2">
            <div className="text-xs text-[#A5A5A5] mb-2">
              Baris kode yang sedang aktif saat ini disorot otomatis:
            </div>
            <div className="rounded-xl border border-[#272727] bg-[#000000] p-3 font-mono text-xs overflow-x-auto leading-relaxed">
              {module.pseudocode.map((line) => {
                const isActive = line.lineNumber === currentStep.highlightedLineNumber;
                return (
                  <div
                    key={line.lineNumber}
                    className={`flex items-center gap-3 px-2 py-1 rounded transition-colors ${
                      isActive ? 'font-bold text-white' : 'text-[#A5A5A5] hover:text-white'
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundColor: `${accentColor}20`,
                            borderLeft: `2px solid ${accentColor}`,
                          }
                        : undefined
                    }
                  >
                    <span className="w-5 text-right text-[#525252] select-none">{line.lineNumber}</span>
                    <span style={{ paddingLeft: `${line.indent * 12}px` }}>{line.code}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: SEJARAH PENEMU & DESKRIPSI ALUR CARA KERJA */}
        {activeTab === 'history' && (
          <div className="space-y-5 text-xs">
            <div className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-4 space-y-3">
              <div
                className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider"
                style={{ color: accentColor }}
              >
                <History className="h-4 w-4" />
                Profil Sejarah & Tokoh Penemu
              </div>
              <div className="grid grid-cols-2 gap-3 text-[#CCCCCC]">
                <div>
                  <span className="text-[#7A7A7A] block text-xs">Tokoh Penemu:</span>
                  <strong className="text-white">{module.history.inventors.join(', ')}</strong>
                </div>
                <div>
                  <span className="text-[#7A7A7A] block text-xs">Tahun Dipublikasikan:</span>
                  <strong className="text-white">{module.history.year}</strong>
                </div>
              </div>
              <div>
                <span className="text-[#7A7A7A] block text-xs">Institusi / Konteks Awal:</span>
                <p className="text-[#CCCCCC] mt-0.5">{module.history.institutionOrContext}</p>
              </div>
              <div>
                <span className="text-[#7A7A7A] block text-xs">Latar Belakang Masalah:</span>
                <p className="text-[#CCCCCC] leading-relaxed mt-0.5">{module.history.backgroundContext}</p>
              </div>
              {module.history.originalPaper && (
                <div className="rounded-lg bg-[#000000] p-3 border border-[#272727]">
                  <span className="text-xs text-[#7A7A7A] font-semibold block">Makalah Rujukan Orisinal:</span>
                  <p className="text-white font-medium mt-0.5">&ldquo;{module.history.originalPaper.title}&rdquo;</p>
                  <p className="text-[#A5A5A5] text-xs mt-0.5">{module.history.originalPaper.publishedIn}</p>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Alur & Mekanisme Cara Kerja
              </h4>
              <p className="text-[#CCCCCC] leading-relaxed">{module.description.howItWorks}</p>

              <div className="space-y-2 mt-2">
                {module.description.workflow.map((wf) => (
                  <div key={wf.stepNumber} className="rounded-lg border border-[#272727] bg-[#000000] p-3">
                    <div className="font-semibold mb-1" style={{ color: accentColor }}>
                      Fase {wf.stepNumber}: {wf.title}
                    </div>
                    <p className="text-[#CCCCCC] text-xs leading-relaxed">{wf.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-4 space-y-2">
              <h5 className="font-semibold text-white">Contoh Penerapan Nyata:</h5>
              <ul className="list-disc pl-4 space-y-1 text-[#CCCCCC]">
                {module.description.realWorldUseCases.map((useCase, idx) => (
                  <li key={idx}>{useCase}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* TAB 5: VIDEO REFERENSI YOUTUBE */}
        {activeTab === 'video' && (
          <div className="space-y-4">
            <div className="text-xs text-[#A5A5A5]">
              Referensi video belajar <strong className="text-white">{module.shortName}</strong> di YouTube untuk memperdalam konsep dan perhitungan manual:
            </div>
            <div className="space-y-2.5">
              {(module.youtubeReferences ?? YOUTUBE_REFERENCES[module.id] ?? []).map((yt, idx) => (
                <a
                  key={idx}
                  href={yt.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#272727] bg-[#1F1F1F] p-3.5 transition-colors hover:border-[#38BDF8]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/15 border border-rose-500/30">
                      <PlaySquare className="h-4 w-4 text-rose-400" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">{yt.title}</div>
                      <div className="text-xs text-[#A5A5A5] truncate mt-0.5">{yt.channel}</div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#A5A5A5]" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: QUIZ EVALUASI */}
        {activeTab === 'quiz' && (
          <div className="space-y-4">
            <div className="text-xs text-[#A5A5A5]">
              Uji pemahaman konsep {module.shortName} setelah memainkan simulasi di samping:
            </div>

            <div className="space-y-4">
              {module.quizzes.map((quiz, qIdx) => {
                const selected = selectedAnswers[quiz.id];
                const isSubmitted = showQuizResults;
                const isCorrect = selected === quiz.correctIndex;

                return (
                  <div key={quiz.id} className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-4 space-y-3">
                    <div className="font-medium text-white text-xs">
                      {qIdx + 1}. {quiz.question}
                    </div>

                    <div className="space-y-1.5">
                      {quiz.options.map((opt, optIdx) => {
                        const isThisSelected = selected === optIdx;
                        let btnStyle = 'border-[#272727] bg-[#181818] text-[#CCCCCC] hover:border-[#313131]';

                        if (isSubmitted) {
                          if (optIdx === quiz.correctIndex) {
                            btnStyle = 'border-emerald-500 bg-emerald-500/20 text-emerald-300 font-semibold';
                          } else if (isThisSelected && !isCorrect) {
                            btnStyle = 'border-rose-500 bg-rose-500/20 text-rose-300';
                          }
                        } else if (isThisSelected) {
                          btnStyle = 'border-emerald-500 bg-emerald-500/10 text-white font-semibold';
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectQuiz(quiz.id, optIdx)}
                            className={`w-full text-left p-2.5 rounded-lg border text-xs transition flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {isSubmitted && optIdx === quiz.correctIndex && (
                              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                            )}
                            {isSubmitted && isThisSelected && !isCorrect && (
                              <XCircle className="h-4 w-4 text-rose-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isSubmitted && (
                      <div className="rounded-lg bg-[#000000] p-3 border border-[#272727] text-xs text-[#CCCCCC]">
                        <strong className="text-emerald-400">Penjelasan: </strong>
                        {quiz.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setShowQuizResults(!showQuizResults)}
              className="w-full rounded-xl py-2.5 text-xs font-bold text-black transition-transform hover:scale-[1.01] active:scale-[0.98]"
              style={{ backgroundColor: accentColor }}
            >
              {showQuizResults ? 'Ulangi Kuis' : 'Periksa Jawaban Kuis'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

