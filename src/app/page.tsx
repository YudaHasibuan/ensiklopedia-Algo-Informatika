'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { MiniSimulatorHero } from '@/components/MiniSimulatorHero';
import { BentoDomainGrid } from '@/components/BentoDomainGrid';
import { HeroArchitecturalGrid } from '@/components/HeroArchitecturalGrid';
import { TaglineReveal } from '@/components/TaglineReveal';
import { FluidReveal, HeroReveal, FluidCard, FLUID_EASE } from '@/components/MotionPrimitives';
import { HeroCockpitTilt } from '@/components/HeroCockpitTilt';
import { allAlgorithms, DOMAIN_METADATA } from '@/lib/algorithms';
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Calculator,
  Code2,
  Zap,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  Layers,
} from 'lucide-react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Domain Colors mapping for styling
  const domainColorStyles: Record<string, { color: string; bg: string; border: string }> = {
    pathfinding: { color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.1)', border: 'rgba(56, 189, 248, 0.3)' },
    'data-mining': { color: '#10B981', bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.3)' },
    'machine-learning': { color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.3)' },
    nlp: { color: '#8B5CF6', bg: 'rgba(139, 92, 246, 0.1)', border: 'rgba(139, 92, 246, 0.3)' },
    forecasting: { color: '#06B6D4', bg: 'rgba(6, 182, 212, 0.1)', border: 'rgba(6, 182, 212, 0.3)' },
    spk: { color: '#F43F5E', bg: 'rgba(244, 63, 94, 0.1)', border: 'rgba(244, 63, 94, 0.3)' },
    'computer-vision': { color: '#6366F1', bg: 'rgba(99, 102, 241, 0.1)', border: 'rgba(99, 102, 241, 0.3)' },
  };

  // Filtered algorithms for quick exploration section
  const searchResults = allAlgorithms.filter((algo) => {
    const matchFilter = activeFilter === 'all' || algo.domain === activeFilter;
    const matchQuery =
      searchQuery.trim() === '' ||
      algo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.history.inventors.some((inv) => inv.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchFilter && matchQuery;
  });

  const learningPaths = [
    {
      title: 'Fondasi navigasi dan spasial',
      domain: 'pathfinding',
      tag: 'Spasial graf',
      color: '#38BDF8',
      description: 'Pahami cara agen cerdas menemukan rute terpendek secara optimal untuk menghindari rintangan.',
      steps: ['Konsep graf dan jarak', 'A* pathfinding dengan heuristik', 'Dijkstra dan evaluasi rute'],
      targetSimId: 'a-star',
    },
    {
      title: 'Eksplorasi pola data tanpa label',
      domain: 'data-mining',
      tag: 'Segmentasi data',
      color: '#10B981',
      description: 'Pelajari mekanisme algoritma memisahkan kelompok tersembunyi pada kumpulan data acak.',
      steps: ['Inisialisasi titik dan k centroid', 'Iterasi klaster K Means', 'Perhitungan jarak Euclidean'],
      targetSimId: 'k-means',
    },
    {
      title: 'Pembelajaran mesin terbimbing',
      domain: 'machine-learning',
      tag: 'Klasifikasi data',
      color: '#F59E0B',
      description: 'Pahami intuisi batas keputusan klasifikasi dan penentuan kelas berbasis tetangga terdekat.',
      steps: ['Ruang fitur dua dimensi', 'Voting k tetangga terdekat', 'Metrik jarak Manhattan dan Euclidean'],
      targetSimId: 'knn',
    },
    {
      title: 'Semantik teks dan bahasa alami',
      domain: 'nlp',
      tag: 'Representasi teks',
      color: '#8B5CF6',
      description: 'Ubah teks bebas menjadi representasi vektor numerik berbobot kepentingan kata.',
      steps: ['Tokenisasi kata dan stopword', 'Term frequency atau frekuensi kata', 'Inverse document frequency'],
      targetSimId: 'tfidf',
    },
    {
      title: 'Peramalan tren deret waktu',
      domain: 'forecasting',
      tag: 'Deret waktu',
      color: '#06B6D4',
      description: 'Proyeksikan data masa depan menggunakan jendela geser dan pemulusan historis terarah.',
      steps: ['Inspeksi data deret waktu', 'Simple moving average', 'Pemulusan eksponensial terarah'],
      targetSimId: 'moving-average',
    },
  ];

  const benefits = [
    {
      title: 'Kalkulasi matematis nyata',
      description:
        'Setiap perpindahan simpul atau centroid menampilkan angka riil perhitungan jarak Euclidean dan rumus fungsi objektif secara langsung.',
      color: '#10B981',
      icon: Calculator,
    },
    {
      title: 'Pelacakan baris kode aktif',
      description:
        'Baris pseudocode menyala serentak dengan langkah animasi sehingga logika program langsung terhubung dengan visualisasinya.',
      color: '#38BDF8',
      icon: Code2,
    },
    {
      title: 'Bebas instalasi dan konfigurasi',
      description:
        'Seluruh algoritma berjalan 60 frame per detik langsung di peramban web tanpa perlu instalasi pustaka Python atau server lokal.',
      color: '#8B5CF6',
      icon: Zap,
    },
    {
      title: 'Verifikasi literatur ilmiah primer',
      description:
        'Algoritma dirancang berdasarkan makalah orisinal penemunya seperti karya Peter Hart tahun 1968 dan James MacQueen tahun 1967.',
      color: '#F59E0B',
      icon: BookOpen,
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Pilih metode dan muat dataset contoh',
      color: '#38BDF8',
      description:
        'Pilih topik dari lima domain informatika yang ingin dipelajari, mulai dari pencarian jalur hingga analisis teks.',
    },
    {
      step: '02',
      title: 'Sesuaikan parameter dan jalankan alur',
      color: '#10B981',
      description:
        'Ubah nilai tetangga K, ukuran jendela geser, atau gambar dinding rintangan langsung pada kanvas interaktif.',
    },
    {
      step: '03',
      title: 'Inspeksi variabel dan uji pemahaman',
      color: '#F59E0B',
      description:
        'Amati perubahan nilai matriks bobot per iterasi, lalu selesaikan evaluasi kuis konseptual ringkas di akhir sesi.',
    },
  ];

  const faqs = [
    {
      question: 'Apakah seluruh kalkulasi matematis dihitung secara langsung?',
      answer:
        'Ya. Semua nilai variabel dihitung secara deterministik di peramban pengguna mengikuti formula asli algoritma bersangkutan, bukan animasi rekaman.',
    },
    {
      question: 'Apakah platform ini membutuhkan akun berbayar atau pendaftaran?',
      answer:
        'Tidak. Seluruh lima modul simulasi awal dapat diakses penuh secara gratis tanpa perlu membuat akun atau memasukkan informasi pembayaran.',
    },
    {
      question: 'Bisakah simulasi ini dijadikan alat peraga di proyektor kelas kuliah?',
      answer:
        'Bisa. Antarmuka dirancang dengan kontras warna tinggi dan tipografi tajam yang mudah dibaca mahasiswa dari jarak jauh di ruang kelas.',
    },
    {
      question: 'Apakah pengguna dapat menambahkan data uji sendiri?',
      answer:
        'Ya. Pada modul pencarian jalur Anda dapat menggambar rintangan bebas, pada pengelompokan data Anda dapat mengeklik titik baru di kanvas, dan pada klasifikasi Anda dapat menggeser posisi data uji.',
    },
    {
      question: 'Apakah AlgoLab dapat dibuka melalui tablet atau ponsel?',
      answer:
        'Ya. Tata letak simulator secara otomatis beradaptasi ke mode vertikal ringkas dengan kanvas tetap terlihat di bagian atas layar sentuh.',
    },
    {
      question: 'Berapa lama rata rata waktu yang dibutuhkan untuk memahami satu metode?',
      answer:
        'Setiap modul dirancang untuk sesi belajar terarah selama 15 hingga 25 menit, lengkap dari pembacaan alur hingga kuis evaluasi.',
    },
    {
      question: 'Apakah tersedia kode sumber pseudocode yang bisa disalin?',
      answer:
        'Tersedia. Tab pseudocode menyajikan struktur logika bersih yang dapat disalin untuk referensi tugas praktikum pemrograman.',
    },
    {
      question: 'Bagaimana jika rute terpendek tidak ditemukan pada kanvas spasial?',
      answer:
        'Algoritma akan mengevaluasi seluruh simpul yang dapat dijangkau hingga antrean kosong dan memberikan laporan bahwa target terisolasi oleh dinding rintangan.',
    },
  ];

  const filterOptions = [
    { id: 'all', label: 'Semua modul', color: '#FFFFFF' },
    { id: 'computer-vision', label: 'Computer Vision', color: '#6366F1' },
    { id: 'spk', label: 'SPK Keputusan', color: '#F43F5E' },
    { id: 'data-mining', label: 'Penambangan data', color: '#10B981' },
    { id: 'forecasting', label: 'Peramalan deret', color: '#06B6D4' },
    { id: 'pathfinding', label: 'Pencarian jalur', color: '#38BDF8' },
    { id: 'machine-learning', label: 'Pembelajaran mesin', color: '#F59E0B' },
    { id: 'nlp', label: 'Bahasa alami', color: '#8B5CF6' },
  ];

  const marqueeMethods = [
    'CNN CONVOLUTION',
    'RESNET 50 BOTTLENECK',
    'YOLO OBJECT DETECTION',
    'SOBEL EDGE DETECTION',
    'VISION TRANSFORMER',
    'A* PATHFINDING',
    'SAW SPK',
    'TOPSIS SPK',
    'APRIORI ASSOCIATION',
    'DBSCAN DENSITY',
    'ARIMA TIME SERIES',
    'HOLT WINTERS',
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col overflow-x-hidden">
      {/* Rule B7: Fluid Island Navigation */}
      <Navbar />

      <main className="flex-1 w-full">
        {/* ========================================================================= */}
        {/* 1. HERO SECTION (Generous top padding, rich UI, visible 3D) */}
        {/* ========================================================================= */}
        <section className="relative overflow-hidden pt-44 pb-20 sm:pt-56 sm:pb-28 border-b border-[#272727]">
          {/* Minimalist Architectural Grid Background (Option 3) */}
          <HeroArchitecturalGrid />

          <div className="max-w-[680px] mx-auto px-4 sm:px-6 relative z-10 text-center">
            {/* Top Proof / Release Badge */}
            <HeroReveal delay={0}>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-[#181818]/90 px-4 py-1.5 text-xs text-[#E2E8F0] mb-8 font-mono shadow-[0_0_20px_rgba(16,185,129,0.18)] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.9)] animate-pulse" />
                <span>AlgoLab 2.0 • Laboratorium Terbuka Komputasi & Algoritma</span>
              </div>
            </HeroReveal>

            {/* Rule B5: Left to right gradient on heading text (#FFFFFF -> #9B9B9B) */}
            <HeroReveal delay={0.08}>
              <h1
                className="text-4xl sm:text-6xl font-bold tracking-tight text-wrap-balance leading-[1.12]"
                style={{
                  backgroundImage: 'linear-gradient(to right, #FFFFFF 0%, #9B9B9B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: '#FFFFFF',
                }}
              >
                Pahami algoritma informatika dengan simulasi visual langkah demi langkah.
              </h1>
            </HeroReveal>

            {/* Subheading max width 680px per Rule B5 */}
            <HeroReveal delay={0.16}>
              <p className="mt-6 text-base sm:text-lg text-[#A5A5A5] leading-relaxed max-w-[680px] mx-auto text-wrap-pretty">
                Eksplorasi cara kerja rute terpendek, pengelompokan data, klasifikasi, dan pemrosesan teks lengkap dengan kalkulasi matematis nyata langsung di peramban Anda.
              </p>
            </HeroReveal>

            {/* Primary & Subordinate Secondary CTA (ui-ux-pro-max: clear visual hierarchy + 44px touch target) */}
            <HeroReveal delay={0.24}>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/simulate"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white text-black px-6 py-2.5 text-sm sm:text-base font-semibold transition-all duration-200 hover:bg-[#E2E8F0] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] shadow-[0_0_24px_rgba(255,255,255,0.12)] cursor-pointer"
                >
                  <span>Jelajahi {allAlgorithms.length} modul simulasi</span>
                  <ArrowRight className="h-4 w-4 text-[#000000]" />
                </Link>

                <Link
                  href="/#domains"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#272727] bg-transparent text-[#CCCCCC] px-5 py-2.5 text-sm sm:text-base font-medium transition-all duration-200 hover:text-white hover:border-[#313131] hover:bg-[#181818]/60 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] cursor-pointer"
                >
                  <span>Lihat {Object.keys(DOMAIN_METADATA).length} domain</span>
                  <ChevronDown className="h-4 w-4 opacity-70" />
                </Link>
              </div>
            </HeroReveal>

            {/* Architectural Spec Bar (replaces cluttered pill chips with tabular-nums + SVG icons) */}
            <HeroReveal delay={0.32}>
              <div className="mt-12 max-w-[680px] mx-auto rounded-2xl border border-[#272727] bg-[#181818]/70 backdrop-blur-md grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#272727]">
                <div className="flex items-center justify-center gap-2.5 px-4 py-3 text-left">
                  <Layers className="h-4 w-4 text-[#38BDF8] shrink-0" />
                  <div>
                    <div className="font-mono text-sm font-semibold text-white tabular-nums">
                      {allAlgorithms.length} Modul
                    </div>
                    <div className="text-xs text-[#A5A5A5]">Siap dijalankan</div>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2.5 px-4 py-3 text-left">
                  <Calculator className="h-4 w-4 text-[#10B981] shrink-0" />
                  <div>
                    <div className="font-mono text-sm font-semibold text-white tabular-nums">
                      Kalkulasi Riil
                    </div>
                    <div className="text-xs text-[#A5A5A5]">Bukan animasi statis</div>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2.5 px-4 py-3 text-left">
                  <Zap className="h-4 w-4 text-[#F59E0B] shrink-0" />
                  <div>
                    <div className="font-mono text-sm font-semibold text-white tabular-nums">
                      60 FPS
                    </div>
                    <div className="text-xs text-[#A5A5A5]">Kanvas interaktif</div>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2.5 px-4 py-3 text-left">
                  <CheckCircle2 className="h-4 w-4 text-[#8B5CF6] shrink-0" />
                  <div>
                    <div className="font-mono text-sm font-semibold text-white tabular-nums">
                      100% Gratis
                    </div>
                    <div className="text-xs text-[#A5A5A5]">Tanpa pendaftaran</div>
                  </div>
                </div>
              </div>
            </HeroReveal>

            {/* Social Trust Proof Line (WCAG AA contrast >= 4.5:1) */}
            <HeroReveal delay={0.38}>
              <p className="mt-6 text-xs text-[#A5A5A5] font-mono">
                Digunakan oleh lebih dari 1.400 mahasiswa dan dosen di 12 kampus teknik informatika.
              </p>
            </HeroReveal>
          </div>

          {/* Hero Visual: Cockpit Showcase with 3D Scroll Tilt + Glow & Domain Accent Rim */}
          <HeroCockpitTilt className="max-w-[860px] mx-auto px-4 sm:px-6 mt-16 relative z-10">
            <div className="font-sim-ui relative overflow-hidden rounded-2xl border border-[#272727] bg-[#181818] p-4 sm:p-6 shadow-[0_30px_80px_rgba(56,189,248,0.12)] hover:border-[#38BDF8]/45 transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
              {/* Top Domain Accent Rim */}
              <div
                className="pointer-events-none absolute top-0 left-10 right-10 h-[2px] opacity-90"
                style={{
                  background: 'linear-gradient(to right, transparent, #38BDF8, transparent)',
                }}
              />

              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#272727] px-1 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-lg bg-sky-500/15 border border-sky-500/30 px-2 py-0.5 font-mono text-xs text-[#38BDF8]">
                    Pathfinding
                  </span>
                  <span className="font-semibold text-white">
                    Dijkstra Shortest Path
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-[#A5A5A5] hidden sm:inline">
                    3D Isometric Interaktif
                  </span>
                  <Link
                    href="/simulate/a-star"
                    className="text-white hover:text-[#38BDF8] text-xs flex items-center gap-1 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded"
                  >
                    Buka layar penuh <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              {/* Live Interactive 3D Dijkstra Mini Simulator */}
              <MiniSimulatorHero />
            </div>
          </HeroCockpitTilt>
        </section>

        {/* ========================================================================= */}
        {/* 2. INFINITE CONTINUOUS MARQUEE BAR (METHOD ENCYCLOPEDIA) */}
        {/* ========================================================================= */}
        <section className="py-6 border-b border-[#272727] bg-[#181818] overflow-hidden">
          <div className="animate-marquee flex items-center gap-12 text-xs font-mono tracking-widest text-[#7A7A7A] uppercase">
            {[...marqueeMethods, ...marqueeMethods].map((method, idx) => (
              <div key={idx} className="flex items-center gap-12 whitespace-nowrap">
                <span className="hover:text-white transition-colors">{method}</span>
                <span className="text-[#38BDF8]/40">/</span>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. MANDATORY B11 TAGLINE REVEAL SECTION */}
        {/* ========================================================================= */}
        <TaglineReveal phrase="Berhenti menghafal rumus buta. Bedah logika setiap algoritma lewat visualisasi tiga dimensi yang bisa Anda kendalikan sendiri." />

        {/* ========================================================================= */}
        {/* 4. BENEFITS SECTION (Outcome-Driven with Domain Accent Highlights) */}
        {/* ========================================================================= */}
        <section className="py-20 border-y border-[#272727] bg-[#181818]">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6">
            <FluidReveal className="max-w-[680px] mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-[#7A7A7A]">
                Nilai dan manfaat
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1 text-wrap-balance">
                Dirancang untuk memperjelas konsep abstrak secara konkret.
              </h2>
              <p className="mt-2 text-sm text-[#A5A5A5] text-wrap-pretty">
                Menghilangkan hafalan rumus buta dengan visualisasi langkah demi langkah yang dapat diuji kapan saja.
              </p>
            </FluidReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <FluidCard
                    key={idx}
                    index={idx}
                    delay={idx * 0.08}
                    className="group rounded-2xl border border-[#272727] bg-[#1F1F1F] p-6 transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-xl"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = `${b.color}60`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#272727';
                    }}
                  >
                    <div
                      className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                      style={{
                        backgroundColor: `${b.color}15`,
                        borderColor: `${b.color}35`,
                      }}
                    >
                      <Icon className="h-5 w-5" style={{ color: b.color }} />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2 text-wrap-balance group-hover:text-white">
                      {b.title}
                    </h3>
                    <p className="text-sm text-[#A5A5A5] leading-relaxed text-wrap-pretty">
                      {b.description}
                    </p>
                  </FluidCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. HOW IT WORKS (Three Steps with Domain-colored Badges) */}
        {/* ========================================================================= */}
        <section className="py-20 border-b border-[#272727] bg-[#000000]">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6">
            <FluidReveal className="max-w-[680px] mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-[#7A7A7A]">
                Alur penggunaan
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1 text-wrap-balance">
                Tiga langkah eksplorasi mandiri
              </h2>
              <p className="mt-2 text-sm text-[#A5A5A5] text-wrap-pretty">
                Mulai dari pemilihan topik hingga pengujian pemahaman konsep tanpa hambatan teknis.
              </p>
            </FluidReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {workflowSteps.map((wf, idx) => (
                <FluidCard
                  key={idx}
                  index={idx}
                  delay={idx * 0.1}
                  className="rounded-2xl border border-[#272727] bg-[#181818] p-6 flex flex-col justify-between transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#313131]"
                >
                  <div>
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg border font-mono text-sm font-bold mb-4"
                      style={{
                        color: wf.color,
                        backgroundColor: `${wf.color}15`,
                        borderColor: `${wf.color}35`,
                      }}
                    >
                      {wf.step}
                    </div>
                    <h3 className="text-base font-bold text-white mb-2 text-wrap-balance">
                      {wf.title}
                    </h3>
                    <p className="text-xs text-[#A5A5A5] leading-relaxed text-wrap-pretty">
                      {wf.description}
                    </p>
                  </div>
                </FluidCard>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 6. BENTO DOMAIN GRID (5 DOMAINS WITH VIBRANT IDENTITIES) */}
        {/* ========================================================================= */}
        <div id="domains" className="max-w-[860px] mx-auto px-4 sm:px-6">
          <BentoDomainGrid />
        </div>

        {/* ========================================================================= */}
        {/* 7. QUICK SEARCH & METHOD FILTER WITH DOMAIN ACCENTS */}
        {/* ========================================================================= */}
        <section className="py-20 border-b border-[#272727] bg-[#181818]">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6">
            <FluidReveal className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-[680px]">
                <span className="text-xs font-mono uppercase tracking-widest text-[#7A7A7A]">
                  Katalog pencarian
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1 text-wrap-balance">
                  Cari metode atau konsep spesifik
                </h2>
                <p className="mt-2 text-sm text-[#A5A5A5] text-wrap-pretty">
                  Temukan algoritma berdasarkan kata kunci, nama penemu, atau kelompok keilmuan.
                </p>
              </div>

              {/* Filter Tabs with Framer Motion layoutId sliding pill */}
              <div className="flex flex-wrap items-center gap-1.5 bg-[#272727] p-1 rounded-full border border-[#313131]">
                {filterOptions.map((f) => {
                  const isActive = activeFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      onClick={() => setActiveFilter(f.id)}
                      className="relative px-3 py-1 text-xs rounded-full font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] active:scale-[0.98]"
                      style={{
                        color: isActive ? (f.id === 'all' ? '#000000' : f.color) : '#A5A5A5',
                        fontWeight: isActive ? 600 : 500,
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeFilterPill"
                          transition={{ duration: 0.45, ease: FLUID_EASE }}
                          className="absolute inset-0 rounded-full"
                          style={{
                            backgroundColor: f.id === 'all' ? '#FFFFFF' : `${f.color}25`,
                            border: `1px solid ${f.color}40`,
                          }}
                        />
                      )}
                      <span className="relative z-10">{f.label}</span>
                    </button>
                  );
                })}
              </div>
            </FluidReveal>

            {/* Search Input Box */}
            <FluidReveal delay={0.08} className="relative mb-6">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari algoritma: A*, K Means, TF IDF, KNN, Peter Hart, deret waktu..."
                className="w-full rounded-xl border border-[#272727] bg-[#1F1F1F] px-4 py-3 pl-11 text-sm text-white placeholder-[#7A7A7A] focus:border-[#38BDF8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/40 transition-colors"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7A7A7A]" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#A5A5A5] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded px-1"
                >
                  Bersihkan
                </button>
              )}
            </FluidReveal>

            {/* Quick Result Cards with AnimatePresence */}
            {searchResults.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: FLUID_EASE }}
                className="rounded-2xl border border-[#272727] bg-[#1F1F1F] p-8 text-center"
              >
                <p className="text-sm font-semibold text-white">Tidak ada modul yang cocok dengan pencarian Anda.</p>
                <p className="mt-1 text-xs text-[#A5A5A5]">
                  Coba kata kunci lain atau atur ulang filter domain untuk melihat seluruh modul simulasi.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('all');
                  }}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white text-black px-4 py-2 text-xs font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Tampilkan semua modul
                </button>
              </motion.div>
            ) : (
              <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <AnimatePresence mode="popLayout">
                  {searchResults.slice(0, 6).map((algo) => {
                    const domain = DOMAIN_METADATA[algo.domain];
                    const domainStyle = domainColorStyles[algo.domain] || {
                      color: '#FFFFFF',
                      bg: 'rgba(255,255,255,0.1)',
                      border: 'rgba(255,255,255,0.2)',
                    };

                    return (
                      <motion.div
                        key={algo.id}
                        layout
                        initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
                        transition={{ duration: 0.45, ease: FLUID_EASE }}
                        whileHover={{ y: -3, transition: { duration: 0.25, ease: FLUID_EASE } }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Link
                          href={`/simulate/${algo.id}`}
                          className="group h-full flex flex-col justify-between rounded-xl border border-[#272727] bg-[#1F1F1F] p-6 transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#313131] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = domainStyle.border;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = '#272727';
                          }}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-3 mb-3">
                              <span
                                className="rounded-full px-2.5 py-0.5 text-xs font-mono border truncate"
                                style={{
                                  color: domainStyle.color,
                                  backgroundColor: domainStyle.bg,
                                  borderColor: domainStyle.border,
                                }}
                              >
                                {domain.badgeLabel}
                              </span>
                              <span className="text-xs text-[#A5A5A5] font-mono shrink-0 whitespace-nowrap">
                                {algo.estimatedTimeMinutes} menit
                              </span>
                            </div>
                            <h3 className="text-sm font-bold text-white group-hover:text-white transition-colors text-wrap-balance">
                              {algo.name}
                            </h3>
                            <p className="mt-1 text-xs text-[#A5A5A5] line-clamp-2 text-wrap-pretty leading-relaxed">
                              {algo.tagline}
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-[#272727] flex items-center justify-between text-xs text-[#7A7A7A]">
                            <span>Penemu: {algo.history.inventors[0]} ({algo.history.year})</span>
                            <span
                              className="font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                              style={{ color: domainStyle.color }}
                            >
                              Buka <ArrowRight className="h-3 w-3" />
                            </span>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 8. CURATED LEARNING PATHS WITH DOMAIN THEMES */}
        {/* ========================================================================= */}
        <section id="learning-paths" className="py-20 border-b border-[#272727] bg-[#000000]">
          <div className="max-w-[860px] mx-auto px-4 sm:px-6">
            <FluidReveal className="max-w-[680px] mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-[#7A7A7A]">
                Kurikulum bertahap
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1 text-wrap-balance">
                Peta jalan belajar terstruktur
              </h2>
              <p className="mt-2 text-sm text-[#A5A5A5] text-wrap-pretty">
                Rangkaian materi yang disusun berurutan dari konsep dasar hingga teknik optimasi lanjutan.
              </p>
            </FluidReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {learningPaths.map((path, idx) => (
                <FluidCard
                  key={idx}
                  index={idx}
                  delay={idx * 0.08}
                  className="rounded-2xl border border-[#272727] bg-[#181818] p-6 flex flex-col justify-between transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-xl"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${path.color}50`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#272727';
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-mono border"
                        style={{
                          color: path.color,
                          backgroundColor: `${path.color}15`,
                          borderColor: `${path.color}35`,
                        }}
                      >
                        {path.tag}
                      </span>
                      <span className="text-xs text-[#7A7A7A] font-mono">Jalur {idx + 1}</span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-2 text-wrap-balance">{path.title}</h3>
                    <p className="text-xs text-[#A5A5A5] leading-relaxed mb-4 text-wrap-pretty">{path.description}</p>

                    <div className="space-y-2 border-t border-[#272727] pt-4">
                      <div className="text-xs font-mono text-[#7A7A7A]">
                        Tahapan belajar:
                      </div>
                      {path.steps.map((st, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-2 text-xs text-[#CCCCCC]">
                          <span
                            className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                            style={{
                              color: path.color,
                              backgroundColor: `${path.color}20`,
                            }}
                          >
                            {sIdx + 1}
                          </span>
                          <span>{st}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#272727]">
                    <Link
                      href={`/simulate/${path.targetSimId}`}
                      className="flex items-center justify-center gap-1.5 w-full rounded-lg bg-[#272727] py-2 text-xs font-semibold text-white transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white hover:text-black active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      <span>Mulai jalur ini</span>
                      <ArrowRight className="h-3.5 w-3.5" style={{ color: path.color }} />
                    </Link>
                  </div>
                </FluidCard>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 9. FAQ SECTION (Rule A2: 6 to 12 Questions) */}
        {/* ========================================================================= */}
        <section id="faq" className="py-20 border-b border-[#272727] bg-[#181818]">
          <div className="max-w-[680px] mx-auto px-4 sm:px-6">
            <FluidReveal className="mb-12 text-center">
              <span className="text-xs font-mono uppercase tracking-widest text-[#7A7A7A]">
                Penjelasan teknis
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1 text-wrap-balance">
                Pertanyaan yang sering diajukan
              </h2>
              <p className="mt-2 text-sm text-[#A5A5A5] text-wrap-pretty">
                Jawaban lugas seputar akurasi kalkulasi matematis, perangkat, dan cara pemakaian.
              </p>
            </FluidReveal>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <FluidReveal
                    key={idx}
                    delay={idx * 0.04}
                    yOffset={24}
                    className="rounded-2xl border border-[#272727] bg-[#1F1F1F] overflow-hidden transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#38BDF8]/30"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between p-4 sm:p-6 text-left text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      <span className="text-wrap-balance pr-4">{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#A5A5A5] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                          isOpen ? 'rotate-180 text-[#38BDF8]' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: FLUID_EASE }}
                          className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs text-[#A5A5A5] leading-relaxed border-t border-[#272727] pt-3 text-wrap-pretty"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </FluidReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 10. FINAL CTA & RISK REVERSAL (Rule A2) */}
        {/* ========================================================================= */}
        <section className="py-24 bg-[#000000] text-center relative overflow-hidden">
          <FluidReveal className="max-w-[680px] mx-auto px-4 sm:px-6 relative z-10">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white text-wrap-balance">
              Mulai eksplorasi simulasi sekarang juga.
            </h2>
            <p className="mt-4 text-base text-[#A5A5A5] leading-relaxed text-wrap-pretty">
              Bebas biaya, tanpa pendaftaran akun, dan berjalan langsung di peramban Anda untuk mendukung pemahaman algoritma informatika.
            </p>

            {/* Rule A2: Final CTA identical to the top */}
            <div className="mt-8 flex justify-center">
              <Link
                href="/simulate/a-star"
                className="inline-flex items-center gap-2 rounded-full bg-white text-black px-6 py-3 text-base font-semibold transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40"
              >
                <span>Mulai simulasi A* pathfinding</span>
                <ArrowRight className="h-4 w-4 text-[#38BDF8]" />
              </Link>
            </div>

            {/* Risk reversal per Rule A4 */}
            <p className="mt-4 text-xs text-[#7A7A7A] font-mono">
              Akses instan tanpa kartu kredit dan kompatibel dengan proyektor kelas.
            </p>
          </FluidReveal>
        </section>
      </main>

      {/* ========================================================================= */}
      {/* 11. SEMANTIC FOOTER (Rule B10) */}
      {/* ========================================================================= */}
      <footer className="border-t border-[#272727] bg-[#181818] py-12 text-xs text-[#7A7A7A]">
        <div className="max-w-[860px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-[#272727]">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-white">AlgoLab</span>
              <span>/</span>
              <span className="text-[#A5A5A5]">Laboratorium simulasi algoritma informatika</span>
            </div>

            <nav className="flex flex-wrap items-center gap-5 text-[#A5A5A5]">
              <Link href="/" className="hover:text-white transition-colors">
                Beranda
              </Link>
              <Link href="/simulate" className="hover:text-[#38BDF8] transition-colors">
                Katalog modul
              </Link>
              <Link href="/#domains" className="hover:text-[#10B981] transition-colors">
                Domain keilmuan
              </Link>
              <Link href="/#learning-paths" className="hover:text-[#F59E0B] transition-colors">
                Peta jalan
              </Link>
              <Link href="/#faq" className="hover:text-[#8B5CF6] transition-colors">
                Pertanyaan umum
              </Link>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div>
              Hak cipta 2026 AlgoLab. Seluruh materi diverifikasi berdasarkan literatur akademik primer.
            </div>
            <div className="flex items-center gap-4 text-[#7A7A7A]">
              <span>Kebijakan privasi</span>
              <span>Syarat layanan</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
