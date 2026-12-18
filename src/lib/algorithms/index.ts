import { aStarModule } from './pathfinding/astar';
import { kMeansModule } from './data-mining/kmeans';
import { aprioriModule } from './data-mining/apriori';
import { dbscanModule } from './data-mining/dbscan';
import { knnModule } from './machine-learning/knn';
import { forecastingModule } from './forecasting/moving-average';
import { arimaModule } from './forecasting/arima';
import { holtWintersModule } from './forecasting/holt-winters';
import { tfidfModule } from './nlp/tfidf';
import { sawModule } from './spk/saw';
import { topsisModule } from './spk/topsis';
import { cnnModule } from './computer-vision/cnn';
import { resnet50Module } from './computer-vision/resnet50';
import { yoloModule } from './computer-vision/yolo';
import { sobelModule } from './computer-vision/sobel';
import { vitModule } from './computer-vision/vit';
import { AlgorithmDomain } from '@/types/algorithm';

export {
  aStarModule,
  kMeansModule,
  aprioriModule,
  dbscanModule,
  knnModule,
  forecastingModule,
  arimaModule,
  holtWintersModule,
  tfidfModule,
  sawModule,
  topsisModule,
  cnnModule,
  resnet50Module,
  yoloModule,
  sobelModule,
  vitModule,
};

export const allAlgorithms = [
  aStarModule,
  kMeansModule,
  aprioriModule,
  dbscanModule,
  knnModule,
  forecastingModule,
  arimaModule,
  holtWintersModule,
  tfidfModule,
  sawModule,
  topsisModule,
  cnnModule,
  resnet50Module,
  yoloModule,
  sobelModule,
  vitModule,
];

export function getAlgorithmById(id: string) {
  return allAlgorithms.find((algo) => algo.id === id);
}

export interface DomainMeta {
  id: AlgorithmDomain;
  name: string;
  badgeLabel: string;
  description: string;
  colorHex: string;
  glowColor: string;
  iconName: string;
  estimatedStudyTime: string;
  difficultyLabel: string;
}

export const DOMAIN_METADATA: Record<AlgorithmDomain, DomainMeta> = {
  pathfinding: {
    id: 'pathfinding',
    name: 'Pencarian Jalur & Spasial',
    badgeLabel: 'Navigasi',
    description: 'Menemukan rute terpendek, eksplorasi graf terarah, dan komputasi spasial cerdas.',
    colorHex: '#38BDF8', // Sky Blue
    glowColor: 'rgba(56, 189, 248, 0.15)',
    iconName: 'Compass',
    estimatedStudyTime: '12 Jam',
    difficultyLabel: 'Menengah',
  },
  'data-mining': {
    id: 'data-mining',
    name: 'Penambangan Data (Data Mining)',
    badgeLabel: 'Analisis',
    description: 'Mengekstrak pola tersembunyi, pengelompokan klaster data, dan reduksi dimensi.',
    colorHex: '#10B981', // Emerald Green
    glowColor: 'rgba(16, 185, 129, 0.15)',
    iconName: 'Database',
    estimatedStudyTime: '18 Jam',
    difficultyLabel: 'Lanjut',
  },
  'machine-learning': {
    id: 'machine-learning',
    name: 'Pembelajaran Mesin (Machine Learning)',
    badgeLabel: 'AI & Model',
    description: 'Melatih model komputer untuk klasifikasi, regresi, dan prediksi batas keputusan.',
    colorHex: '#F59E0B', // Amber Gold
    glowColor: 'rgba(245, 158, 11, 0.15)',
    iconName: 'Cpu',
    estimatedStudyTime: '24 Jam',
    difficultyLabel: 'Lanjut',
  },
  nlp: {
    id: 'nlp',
    name: 'Pemrosesan Bahasa Alami (NLP)',
    badgeLabel: 'Bahasa',
    description: 'Analisis semantik teks, tokenisasi kata, vektorisasi TF-IDF, dan model bahasa.',
    colorHex: '#8B5CF6', // Violet Purple
    glowColor: 'rgba(139, 92, 246, 0.15)',
    iconName: 'MessageSquare',
    estimatedStudyTime: '16 Jam',
    difficultyLabel: 'Menengah',
  },
  forecasting: {
    id: 'forecasting',
    name: 'Peramalan Tren & Deret Waktu',
    badgeLabel: 'Prediksi',
    description: 'Memproyeksikan data masa depan berdasarkan pola historis deret waktu kontinu.',
    colorHex: '#06B6D4', // Cyan Blue
    glowColor: 'rgba(6, 182, 212, 0.15)',
    iconName: 'TrendingUp',
    estimatedStudyTime: '14 Jam',
    difficultyLabel: 'Menengah',
  },
  spk: {
    id: 'spk',
    name: 'Sistem Pendukung Keputusan (SPK)',
    badgeLabel: 'Keputusan',
    description: 'Pemeringkatan alternatif multi-kriteria (MADM) berbasis normalisasi matriks dan jarak ideal.',
    colorHex: '#F43F5E', // Rose Coral
    glowColor: 'rgba(244, 63, 94, 0.15)',
    iconName: 'Scale',
    estimatedStudyTime: '15 Jam',
    difficultyLabel: 'Menengah',
  },
  'computer-vision': {
    id: 'computer-vision',
    name: 'Visi Komputer (Computer Vision)',
    badgeLabel: 'Visi Komputer',
    description: 'Ekstraksi fitur spasial citra, konvolusi kernel, dan arsitektur deep learning residual.',
    colorHex: '#6366F1', // Electric Indigo
    glowColor: 'rgba(99, 102, 241, 0.15)',
    iconName: 'Eye',
    estimatedStudyTime: '20 Jam',
    difficultyLabel: 'Lanjut',
  },
};
