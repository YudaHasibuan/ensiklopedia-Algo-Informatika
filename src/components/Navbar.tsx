'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Cpu,
  Database,
  MessageSquare,
  TrendingUp,
  Scale,
  Eye,
  Search,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navItems = [
    { name: 'A* pathfinding', href: '/simulate/a-star', icon: Compass, color: '#38BDF8', domain: 'Navigasi' },
    { name: 'K-Means clustering', href: '/simulate/k-means', icon: Database, color: '#10B981', domain: 'Analisis' },
    { name: 'KNN classifier', href: '/simulate/knn', icon: Cpu, color: '#F59E0B', domain: 'AI & Model' },
    { name: 'Moving average', href: '/simulate/moving-average', icon: TrendingUp, color: '#06B6D4', domain: 'Prediksi' },
    { name: 'ARIMA(p,d,q)', href: '/simulate/arima', icon: TrendingUp, color: '#06B6D4', domain: 'Prediksi' },
    { name: 'Holt-Winters', href: '/simulate/holt-winters', icon: TrendingUp, color: '#06B6D4', domain: 'Prediksi' },
    { name: 'Apriori & DBSCAN', href: '/simulate/apriori', icon: Database, color: '#10B981', domain: 'Analisis' },
    { name: 'SAW & TOPSIS (SPK)', href: '/simulate/saw', icon: Scale, color: '#F43F5E', domain: 'Keputusan' },
    { name: 'CNN & ResNet-50', href: '/simulate/cnn', icon: Eye, color: '#6366F1', domain: 'Visi Komputer' },
    { name: 'Tokenisasi dan TF-IDF', href: '/simulate/tfidf', icon: MessageSquare, color: '#8B5CF6', domain: 'Bahasa' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none mt-6">
      <div className="w-full max-w-[860px] pointer-events-auto">
        {/* Rule B7: Fluid Island Nav detached glass pill */}
        <nav className="relative flex items-center justify-between rounded-full border border-[#272727] bg-[#181818]/90 px-5 py-2.5 backdrop-blur-2xl transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-2xl shadow-black/80">
          {/* Left: Brand Logo (IsoCube) */}
          <Link href="/" className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-full">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#000000] border border-[#272727] shadow-[0_0_12px_rgba(56,189,248,0.18)]">
              <svg viewBox="0 0 28 28" className="h-5 w-5" aria-hidden="true">
                <polygon
                  points="14,3 24,8.5 14,14 4,8.5"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <polygon
                  points="4,8.5 14,14 14,25 4,19.5"
                  fill="#10B981"
                  fillOpacity="0.24"
                  stroke="#10B981"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <polygon
                  points="24,8.5 14,14 14,25 24,19.5"
                  fill="#6366F1"
                  fillOpacity="0.24"
                  stroke="#6366F1"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <circle cx="14" cy="14" r="2.2" fill="#FFFFFF" />
              </svg>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-tight text-white">
                AlgoLab
              </span>
              <span className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 text-xs text-emerald-400 font-mono hidden sm:inline">
                v1.0
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-[#A5A5A5]">
            <Link
              href="/"
              className={`px-3 py-1.5 rounded-full transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                pathname === '/' ? 'text-white bg-[#272727]' : 'hover:text-white hover:bg-[#272727]/50'
              }`}
            >
              Beranda
            </Link>

            {/* Simulations Dropdown with Domain Colors */}
            <div className="relative group" onMouseLeave={() => setIsDropdownOpen(false)}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                onMouseEnter={() => setIsDropdownOpen(true)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  pathname.startsWith('/simulate')
                    ? 'text-white bg-[#272727]'
                    : 'hover:text-white hover:bg-[#272727]/50'
                }`}
              >
                <span>Simulasi</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-60 group-hover:rotate-180 transition-transform duration-300" />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-72 rounded-2xl border border-[#272727] bg-[#181818] p-2 shadow-2xl backdrop-blur-2xl"
                  >
                    <div className="px-3 py-1.5 text-xs font-mono text-[#A5A5A5] border-b border-[#272727] mb-1">
                      Metode unggulan
                    </div>
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsDropdownOpen(false)}
                          className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition-colors duration-200 ${
                            active
                              ? 'bg-[#272727] text-white font-medium'
                              : 'text-[#A5A5A5] hover:bg-[#272727]/60 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className="h-3.5 w-3.5" style={{ color: item.color }} />
                            <span>{item.name}</span>
                          </div>
                          <span
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded border"
                            style={{
                              color: item.color,
                              backgroundColor: `${item.color}15`,
                              borderColor: `${item.color}30`,
                            }}
                          >
                            {item.domain}
                          </span>
                        </Link>
                      );
                    })}
                    <div className="pt-1 mt-1 border-t border-[#272727]">
                      <Link
                        href="/simulate"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-white hover:bg-[#272727] transition-colors"
                      >
                        <span>Semua modul katalog</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8]" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/#domains"
              className="px-3 py-1.5 rounded-full hover:text-white hover:bg-[#272727]/50 transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              Domain
            </Link>

            <Link
              href="/#learning-paths"
              className="px-3 py-1.5 rounded-full hover:text-white hover:bg-[#272727]/50 transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              Peta jalan
            </Link>

            <Link
              href="/#faq"
              className="px-3 py-1.5 rounded-full hover:text-white hover:bg-[#272727]/50 transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              Pertanyaan umum
            </Link>
          </div>

          {/* Right: Search & Smaller Header CTA Button */}
          <div className="flex items-center gap-2">
            <Link
              href="/simulate"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#272727] bg-[#181818] text-[#A5A5A5] hover:text-white hover:border-[#38BDF8]/40 transition-colors"
              title="Cari modul simulasi"
            >
              <Search className="h-3.5 w-3.5" />
            </Link>

            {/* Header button */}
            <Link
              href="/simulate/a-star"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white text-black px-3.5 py-1.5 text-sm font-semibold transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.02] active:scale-[0.98] shadow-sm shadow-white/20"
            >
              <span>Coba simulasi</span>
            </Link>

            {/* Hamburger Morph Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="relative flex md:hidden h-8 w-8 items-center justify-center rounded-full border border-[#272727] bg-[#181818] text-white"
              aria-label="Toggle menu"
            >
              <span
                className={`absolute h-0.5 w-4 bg-white transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isMobileMenuOpen ? 'rotate-45' : '-translate-y-1'
                }`}
              />
              <span
                className={`absolute h-0.5 w-4 bg-white transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isMobileMenuOpen ? '-rotate-45' : 'translate-y-1'
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Modal expansion with heavy glass effect */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              className="mt-3 rounded-3xl border border-[#272727] bg-black/90 p-6 backdrop-blur-3xl md:hidden space-y-4"
            >
              <div className="space-y-2">
                {[
                  { label: 'Beranda', href: '/' },
                  { label: 'Katalog simulasi', href: '/simulate' },
                  { label: 'Domain informatika', href: '/#domains' },
                  { label: 'Peta jalan belajar', href: '/#learning-paths' },
                  { label: 'Pertanyaan umum', href: '/#faq' },
                ].map((item, idx) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * (idx + 1), duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-3 py-2 text-base font-medium text-white hover:bg-[#181818] rounded-xl"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#272727]">
                <div className="text-xs font-mono text-[#A5A5A5] px-3 mb-2">
                  Pilihan metode simulasi
                </div>
                <div className="space-y-1">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-1.5 text-sm rounded-lg hover:bg-[#181818]"
                    >
                      <div className="flex items-center gap-2">
                        <item.icon className="h-4 w-4" style={{ color: item.color }} />
                        <span className="text-white">{item.name}</span>
                      </div>
                      <span className="text-xs font-mono" style={{ color: item.color }}>
                        {item.domain}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
