import type { YouTubeReference } from '@/types/algorithm';

/**
 * Curated YouTube learning references for all 16 algorithm modules.
 * Uses stable YouTube search URLs targeting top educational channels so links never break.
 */
export const YOUTUBE_REFERENCES: Record<string, YouTubeReference[]> = {
  'a-star': [
    {
      title: 'A* Pathfinding Algorithm Explained Visually',
      channel: 'Sebastian Lague / YouTube',
      url: 'https://www.youtube.com/results?search_query=Sebastian+Lague+A*+Pathfinding+Algorithm',
    },
    {
      title: 'Tutorial Algoritma A* (A-Star) Bahasa Indonesia',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=algoritma+A+star+pathfinding+indonesia',
    },
  ],
  'k-means': [
    {
      title: 'StatQuest: K-means Clustering',
      channel: 'StatQuest with Josh Starmer',
      url: 'https://www.youtube.com/results?search_query=StatQuest+K-means+clustering',
    },
    {
      title: 'Perhitungan Manual K-Means Clustering (Indonesia)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=perhitungan+manual+k-means+clustering+indonesia',
    },
  ],
  apriori: [
    {
      title: 'Apriori Algorithm & Association Rule Mining',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=Apriori+algorithm+association+rules+support+confidence',
    },
    {
      title: 'Tutorial Data Mining Algoritma Apriori (Indonesia)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=algoritma+apriori+data+mining+indonesia',
    },
  ],
  dbscan: [
    {
      title: 'StatQuest: DBSCAN Clustering',
      channel: 'StatQuest with Josh Starmer',
      url: 'https://www.youtube.com/results?search_query=StatQuest+DBSCAN+clustering',
    },
    {
      title: 'Penjelasan DBSCAN Epsilon & MinPts (Indonesia)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=algoritma+DBSCAN+clustering+indonesia',
    },
  ],
  knn: [
    {
      title: 'StatQuest: K-Nearest Neighbors (KNN)',
      channel: 'StatQuest with Josh Starmer',
      url: 'https://www.youtube.com/results?search_query=StatQuest+K-nearest+neighbors+clearly+explained',
    },
    {
      title: 'Contoh Hitung Manual K-Nearest Neighbor (Indonesia)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=perhitungan+manual+KNN+indonesia',
    },
  ],
  'moving-average': [
    {
      title: 'Simple Moving Average & Exponential Smoothing',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=moving+average+and+exponential+smoothing+forecasting',
    },
    {
      title: 'Peramalan SMA dan SES Bahasa Indonesia',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=single+exponential+smoothing+moving+average+indonesia',
    },
  ],
  arima: [
    {
      title: 'ARIMA Time Series Forecasting Explained',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=ARIMA+time+series+forecasting+p+d+q+explained',
    },
    {
      title: 'Belajar Model ARIMA & ACF PACF (Indonesia)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=tutorial+ARIMA+time+series+indonesia',
    },
  ],
  'holt-winters': [
    {
      title: 'Holt-Winters Triple Exponential Smoothing',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=Holt+Winters+triple+exponential+smoothing+explained',
    },
    {
      title: 'Perhitungan Holt-Winters Musiman (Indonesia)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=metode+holt+winters+indonesia',
    },
  ],
  tfidf: [
    {
      title: 'TF-IDF Explained (Term Frequency Inverse Document Frequency)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=TF-IDF+NLP+explained',
    },
    {
      title: 'Perhitungan Manual TF-IDF NLP (Indonesia)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=perhitungan+manual+TF-IDF+indonesia',
    },
  ],
  saw: [
    {
      title: 'Sistem Pendukung Keputusan Metode SAW (Indonesia)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=SPK+metode+SAW+simple+additive+weighting+indonesia',
    },
    {
      title: 'Simple Additive Weighting (SAW) Decision Matrix',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=Simple+Additive+Weighting+SAW+MCDM',
    },
  ],
  topsis: [
    {
      title: 'SPK Metode TOPSIS Lengkap dengan Rumus (Indonesia)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=SPK+metode+TOPSIS+perhitungan+manual+indonesia',
    },
    {
      title: 'TOPSIS Multi-Criteria Decision Making Explained',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=TOPSIS+method+explained+step+by+step',
    },
  ],
  cnn: [
    {
      title: '3Blue1Brown / StatQuest: Convolutional Neural Networks',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=convolutional+neural+network+CNN+explained+visually',
    },
    {
      title: 'Cara Kerja Konvolusi & Max Pooling CNN (Indonesia)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=cara+kerja+CNN+convolutional+neural+network+indonesia',
    },
  ],
  'resnet-50': [
    {
      title: 'ResNet & Skip Connections Explained (Vanishing Gradient)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=ResNet+skip+connections+bottleneck+explained',
    },
    {
      title: 'Arsitektur ResNet-50 Deep Learning (Indonesia)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=arsitektur+ResNet+50+indonesia',
    },
  ],
  yolo: [
    {
      title: 'YOLO Object Detection, IoU & Non-Max Suppression',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=YOLO+object+detection+IoU+non+max+suppression',
    },
    {
      title: 'Penjelasan YOLO & IoU Bahasa Indonesia',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=cara+kerja+YOLO+object+detection+indonesia',
    },
  ],
  'sobel-edge': [
    {
      title: 'Sobel Edge Detection & Image Gradients (Computerphile)',
      channel: 'Computerphile / YouTube',
      url: 'https://www.youtube.com/results?search_query=Computerphile+Sobel+edge+detection',
    },
    {
      title: 'Deteksi Tepi Operator Sobel (Indonesia)',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=deteksi+tepi+sobel+pengolahan+citra+indonesia',
    },
  ],
  vit: [
    {
      title: 'Vision Transformer (ViT) Explained',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=Vision+Transformer+ViT+explained+patches+attention',
    },
    {
      title: 'Pengenalan Vision Transformer (ViT) Indonesia',
      channel: 'Pencarian Terkurasi YouTube',
      url: 'https://www.youtube.com/results?search_query=Vision+Transformer+ViT+indonesia',
    },
  ],
};

