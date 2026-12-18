'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Compass, Database, Cpu, MessageSquare, TrendingUp, Scale, Eye, ArrowRight, Clock, Award } from 'lucide-react';
import { DOMAIN_METADATA } from '@/lib/algorithms';
import { FLUID_EASE, FluidReveal } from '@/components/MotionPrimitives';

interface DomainCardProps {
  id: keyof typeof DOMAIN_METADATA;
  featuredSimId: string;
  featuredSimName: string;
  methods: string[];
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  hoverBorder: string;
}

const DOMAIN_CARDS_DATA: DomainCardProps[] = [
  {
    id: 'pathfinding',
    featuredSimId: 'a-star',
    featuredSimName: 'A* pathfinding',
    methods: ['A* search', 'Dijkstra', 'BFS dan DFS', 'Greedy best first'],
    accentColor: '#38BDF8', // Sky Blue
    accentBg: 'rgba(56, 189, 248, 0.1)',
    accentBorder: 'rgba(56, 189, 248, 0.25)',
    hoverBorder: 'rgba(56, 189, 248, 0.55)',
  },
  {
    id: 'data-mining',
    featuredSimId: 'apriori',
    featuredSimName: 'Apriori & DBSCAN',
    methods: ['K-Means', 'Apriori', 'DBSCAN', 'PCA'],
    accentColor: '#10B981', // Emerald Green
    accentBg: 'rgba(16, 185, 129, 0.1)',
    accentBorder: 'rgba(16, 185, 129, 0.25)',
    hoverBorder: 'rgba(16, 185, 129, 0.55)',
  },
  {
    id: 'machine-learning',
    featuredSimId: 'knn',
    featuredSimName: 'K-Nearest Neighbors',
    methods: ['KNN', 'Decision tree', 'Naive Bayes', 'Regresi linear'],
    accentColor: '#F59E0B', // Amber Gold
    accentBg: 'rgba(245, 158, 11, 0.1)',
    accentBorder: 'rgba(245, 158, 11, 0.25)',
    hoverBorder: 'rgba(245, 158, 11, 0.55)',
  },
  {
    id: 'nlp',
    featuredSimId: 'tfidf',
    featuredSimName: 'Tokenisasi dan TF-IDF',
    methods: ['TF-IDF', 'Tokenisasi', 'Stemming kata', 'Word2Vec'],
    accentColor: '#8B5CF6', // Violet Purple
    accentBg: 'rgba(139, 92, 246, 0.1)',
    accentBorder: 'rgba(139, 92, 246, 0.25)',
    hoverBorder: 'rgba(139, 92, 246, 0.55)',
  },
  {
    id: 'forecasting',
    featuredSimId: 'arima',
    featuredSimName: 'ARIMA & Holt-Winters',
    methods: ['ARIMA(p,d,q)', 'Holt-Winters', 'Moving average', 'SES'],
    accentColor: '#06B6D4', // Cyan Blue
    accentBg: 'rgba(6, 182, 212, 0.1)',
    accentBorder: 'rgba(6, 182, 212, 0.25)',
    hoverBorder: 'rgba(6, 182, 212, 0.55)',
  },
  {
    id: 'spk',
    featuredSimId: 'saw',
    featuredSimName: 'SAW & TOPSIS',
    methods: ['SAW', 'TOPSIS', 'AHP', 'Weighted Product'],
    accentColor: '#F43F5E', // Rose Coral
    accentBg: 'rgba(244, 63, 94, 0.1)',
    accentBorder: 'rgba(244, 63, 94, 0.25)',
    hoverBorder: 'rgba(244, 63, 94, 0.55)',
  },
  {
    id: 'computer-vision',
    featuredSimId: 'cnn',
    featuredSimName: 'CNN, ResNet & YOLO',
    methods: ['CNN', 'ResNet-50', 'YOLO IoU', 'Sobel Edge', 'ViT'],
    accentColor: '#6366F1', // Electric Indigo
    accentBg: 'rgba(99, 102, 241, 0.1)',
    accentBorder: 'rgba(99, 102, 241, 0.25)',
    hoverBorder: 'rgba(99, 102, 241, 0.55)',
  },
];

export function BentoDomainGrid() {
  const getIcon = (id: string, color: string) => {
    const props = { className: 'h-5 w-5', style: { color } };
    switch (id) {
      case 'pathfinding':
        return <Compass {...props} />;
      case 'data-mining':
        return <Database {...props} />;
      case 'machine-learning':
        return <Cpu {...props} />;
      case 'nlp':
        return <MessageSquare {...props} />;
      case 'forecasting':
        return <TrendingUp {...props} />;
      case 'spk':
        return <Scale {...props} />;
      case 'computer-vision':
        return <Eye {...props} />;
      default:
        return <Compass {...props} />;
    }
  };

  return (
    <section id="domains" className="w-full py-20 border-b border-[#272727]">
      {/* Section Header */}
      <FluidReveal className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 max-w-[680px]">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#7A7A7A]">
            Klasifikasi keilmuan
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1 text-wrap-balance">
            Jelajahi tujuh domain algoritma informatika
          </h2>
          <p className="mt-2 text-sm text-[#A5A5A5] text-wrap-pretty">
            Setiap domain dirancang dengan identitas warna fungsional untuk membedakan kalkulasi, struktur graf, dan pola dataset.
          </p>
        </div>
      </FluidReveal>

      {/* Grid: 5 Domain Cards with Distinct Functional Colors */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DOMAIN_CARDS_DATA.map((card, idx) => {
          const meta = DOMAIN_METADATA[card.id];
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 48, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.85, delay: idx * 0.08, ease: FLUID_EASE }}
              whileHover={{ y: -4, transition: { duration: 0.3, ease: FLUID_EASE } }}
              whileTap={{ scale: 0.98, transition: { duration: 0.15, ease: FLUID_EASE } }}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#272727] bg-[#181818] p-6 transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-xl"
              style={{
                boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = card.hoverBorder;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#272727';
              }}
            >
              <div>
                {/* Header: Icon & Domain Color Badge */}
                <div className="mb-4 flex items-center justify-between">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
                    style={{
                      backgroundColor: card.accentBg,
                      borderColor: card.accentBorder,
                    }}
                  >
                    {getIcon(card.id, card.accentColor)}
                  </div>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-medium font-mono border"
                    style={{
                      backgroundColor: card.accentBg,
                      borderColor: card.accentBorder,
                      color: card.accentColor,
                    }}
                  >
                    {meta.badgeLabel}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-base font-bold text-white group-hover:text-white transition-colors text-wrap-balance">
                  {meta.name}
                </h3>
                <p className="mt-2 text-xs text-[#A5A5A5] line-clamp-2 leading-relaxed text-wrap-pretty">
                  {meta.description}
                </p>

                {/* Meta details */}
                <div className="mt-4 space-y-2 border-t border-[#272727] pt-4 text-xs text-[#A5A5A5]">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 text-[#7A7A7A]" />
                      Tingkat kesulitan
                    </span>
                    <span className="text-white font-medium">{meta.difficultyLabel}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#7A7A7A]" />
                      Estimasi belajar
                    </span>
                    <span className="text-white font-medium">{meta.estimatedStudyTime}</span>
                  </div>
                </div>

                {/* Methods Pill list */}
                <div className="mt-4">
                  <div className="text-xs font-mono text-[#7A7A7A] mb-2">Metode tercakup</div>
                  <div className="flex flex-wrap gap-1.5">
                    {card.methods.map((m, mIdx) => (
                      <span
                        key={mIdx}
                        className="rounded-lg bg-[#272727] px-2 py-0.5 text-xs text-[#CCC] font-mono transition-colors group-hover:bg-[#313131]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-[#272727]">
                <Link
                  href={`/simulate/${card.featuredSimId}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#272727] px-3 py-2 text-sm font-semibold text-white transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white hover:text-black active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] group-hover:border"
                  style={{
                    borderColor: card.accentBorder,
                  }}
                >
                  <span>Buka {card.featuredSimName}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
