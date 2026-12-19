'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { allAlgorithms, DOMAIN_METADATA } from '@/lib/algorithms';
import {
  Compass,
  Database,
  Cpu,
  MessageSquare,
  TrendingUp,
  Scale,
  Eye,
  Search,
  Sparkles,
  ArrowRight,
  Clock,
  Award,
  Layers,
  History,
} from 'lucide-react';

export default function SimulateCatalogPage() {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredAlgorithms = allAlgorithms.filter((algo) => {
    const matchDomain = selectedDomain === 'all' || algo.domain === selectedDomain;
    const matchSearch =
      searchQuery.trim() === '' ||
      algo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.history.inventors.some((inv) => inv.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchDomain && matchSearch;
  });

  const getDomainIcon = (domain: string) => {
    switch (domain) {
      case 'pathfinding':
        return <Compass className="h-4 w-4 text-sky-400" />;
      case 'data-mining':
        return <Database className="h-4 w-4 text-emerald-400" />;
      case 'machine-learning':
        return <Cpu className="h-4 w-4 text-amber-400" />;
      case 'nlp':
        return <MessageSquare className="h-4 w-4 text-purple-400" />;
      case 'forecasting':
        return <TrendingUp className="h-4 w-4 text-cyan-400" />;
      case 'spk':
        return <Scale className="h-4 w-4 text-rose-400" />;
      case 'computer-vision':
        return <Eye className="h-4 w-4 text-indigo-400" />;
      default:
        return <Layers className="h-4 w-4 text-gray-400" />;
    }
  };

  const domainFilterOptions = [
    { id: 'all', label: 'Semua Domain', count: allAlgorithms.length },
    { id: 'spk', label: 'SPK (Keputusan)', count: allAlgorithms.filter((a) => a.domain === 'spk').length },
    { id: 'computer-vision', label: 'Computer Vision', count: allAlgorithms.filter((a) => a.domain === 'computer-vision').length },
    { id: 'data-mining', label: 'Data Mining', count: allAlgorithms.filter((a) => a.domain === 'data-mining').length },
    { id: 'forecasting', label: 'Peramalan Tren', count: allAlgorithms.filter((a) => a.domain === 'forecasting').length },
    { id: 'pathfinding', label: 'Pencarian Jalur', count: allAlgorithms.filter((a) => a.domain === 'pathfinding').length },
    { id: 'machine-learning', label: 'Machine Learning', count: allAlgorithms.filter((a) => a.domain === 'machine-learning').length },
    { id: 'nlp', label: 'NLP', count: allAlgorithms.filter((a) => a.domain === 'nlp').length },
  ];

  return (
    <div className="min-h-screen bg-[#000000] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 pt-28 pb-12 sm:px-6 lg:px-8">
        {/* Header Breadcrumb & Title */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
            <Link href="/" className="hover:text-emerald-400 transition">
              Beranda
            </Link>
            <span>/</span>
            <span className="text-gray-200">Katalog Simulasi</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
                Laboratorium Simulasi Algoritma
              </h1>
              <p className="mt-2 text-sm text-gray-400 max-w-2xl leading-relaxed">
                Pilih modul algoritma interaktif untuk melihat simulasi visual real-time, penelusuran langkah matematis live, kode pseudocode ter-sinkron, dan sejarah penemu aslinya.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full w-fit">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{allAlgorithms.length} Modul Siap Dijalankan</span>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-8 space-y-4 rounded-2xl border border-gray-800 bg-[#111827]/70 p-4 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari algoritma, rumus, penemu, atau domain (contoh: A*, K-Means, TF-IDF, Hart)..."
                className="w-full rounded-xl border border-gray-800 bg-gray-900/90 pl-10 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Domain Badges Filter */}
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-gray-800/80">
            <span className="text-xs text-gray-400 mr-1 hidden sm:inline">Kategori:</span>
            {domainFilterOptions.map((opt) => {
              const active = selectedDomain === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setSelectedDomain(opt.id)}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition ${
                    active
                      ? 'bg-emerald-500 text-black font-semibold shadow-sm'
                      : 'bg-gray-800/80 text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                      active ? 'bg-black/20 text-black' : 'bg-gray-900 text-gray-400'
                    }`}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Algorithm Grid */}
        {filteredAlgorithms.length === 0 ? (
          <div className="rounded-2xl border border-gray-800 bg-[#111827] p-12 text-center">
            <p className="text-base font-semibold text-gray-300">Tidak ada simulasi yang cocok dengan pencarian.</p>
            <p className="text-xs text-gray-500 mt-1">Coba kata kunci lain atau pilih "Semua Domain".</p>
            <button
              onClick={() => {
                setSelectedDomain('all');
                setSearchQuery('');
              }}
              className="mt-4 rounded-xl bg-gray-800 px-4 py-2 text-xs font-semibold text-emerald-400 hover:bg-gray-700 transition"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAlgorithms.map((algo) => {
              const domain = DOMAIN_METADATA[algo.domain];
              return (
                <div
                  key={algo.id}
                  className="flex flex-col justify-between rounded-2xl border border-gray-800 bg-[#111827] p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-gray-700 hover:shadow-2xl"
                >
                  <div>
                    {/* Top Row: Domain Badge & Estimated Time */}
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1F1F1F] border border-[#272727]">
                          {getDomainIcon(algo.domain)}
                        </div>
                        <span
                          className="rounded-full px-2.5 py-0.5 text-xs font-semibold border font-mono truncate"
                          style={{
                            backgroundColor: `${domain.colorHex}15`,
                            color: domain.colorHex,
                            borderColor: `${domain.colorHex}30`,
                          }}
                        >
                          {domain.badgeLabel}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#A5A5A5] font-mono shrink-0 whitespace-nowrap">
                        <Clock className="h-3.5 w-3.5 text-[#7A7A7A]" />
                        <span>{algo.estimatedTimeMinutes} menit</span>
                      </div>
                    </div>

                    {/* Title & Tagline */}
                    <h2 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {algo.name}
                    </h2>
                    <p className="mt-1.5 text-xs text-gray-400 leading-relaxed line-clamp-2">
                      {algo.tagline}
                    </p>

                    {/* Historical Context Badge */}
                    <div className="mt-4 rounded-xl bg-[#090D14] border border-gray-800/80 p-3 text-[11px] space-y-1">
                      <div className="flex items-center gap-1 text-gray-400 font-medium">
                        <History className="h-3 w-3 text-emerald-400" />
                        <span>Sejarah Penemu ({algo.history.year}):</span>
                      </div>
                      <div className="text-white font-semibold">
                        {algo.history.inventors.join(', ')}
                      </div>
                      <div className="text-gray-400 text-[10px] line-clamp-1">
                        {algo.history.institutionOrContext}
                      </div>
                    </div>

                    {/* Key Capabilities */}
                    <div className="mt-3">
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-500">
                        Fitur Interaktif Utama:
                      </span>
                      <div className="mt-1 flex flex-wrap gap-1">
                        <span className="rounded bg-gray-800 px-2 py-0.5 text-[10px] text-gray-300">
                          Step-by-Step Math
                        </span>
                        <span className="rounded bg-gray-800 px-2 py-0.5 text-[10px] text-gray-300">
                          Pseudocode Live
                        </span>
                        <span className="rounded bg-gray-800 px-2 py-0.5 text-[10px] text-gray-300">
                          Kuis {algo.quizzes.length} Soal
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Launch Simulation Button */}
                  <div className="mt-5 pt-3 border-t border-gray-800/80">
                    <Link
                      href={`/simulate/${algo.id}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:from-emerald-500 hover:to-teal-500 hover:shadow-emerald-500/20"
                    >
                      <span>Buka Simulasi Interaktif</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
