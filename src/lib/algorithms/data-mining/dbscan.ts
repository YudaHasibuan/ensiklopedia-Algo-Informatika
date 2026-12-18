import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface DBSCANPoint {
  id: number;
  x: number;
  y: number;
  cluster: number; // -1 = noise, 0+ = cluster id
  role: 'unvisited' | 'core' | 'border' | 'noise';
}

export interface DBSCANParams {
  eps: number;
  minPts: number;
}

export interface DBSCANStepState extends BaseStepState {
  points: DBSCANPoint[];
  activePointId: number | null;
  eps: number;
  minPts: number;
  clusterCount: number;
  noiseCount: number;
}

const RAW_POINTS: { id: number; x: number; y: number }[] = [
  // Cluster 0 (bottom-left crescent)
  { id: 1, x: 20, y: 26 },
  { id: 2, x: 26, y: 31 },
  { id: 3, x: 32, y: 28 },
  { id: 4, x: 24, y: 21 },
  { id: 5, x: 36, y: 22 },
  { id: 6, x: 29, y: 36 },
  // Cluster 1 (top-right dense group)
  { id: 7, x: 68, y: 72 },
  { id: 8, x: 74, y: 76 },
  { id: 9, x: 79, y: 70 },
  { id: 10, x: 72, y: 65 },
  { id: 11, x: 64, y: 68 },
  { id: 12, x: 76, y: 81 },
  // Outliers / Noise
  { id: 13, x: 16, y: 82 },
  { id: 14, x: 86, y: 24 },
  { id: 15, x: 50, y: 49 },
];

export const dbscanModule: AlgorithmModule<DBSCANParams, DBSCANStepState> = {
  id: 'dbscan',
  name: 'DBSCAN (Density-Based Clustering)',
  shortName: 'DBSCAN',
  domain: 'data-mining',
  difficulty: 'intermediate',
  estimatedTimeMinutes: 20,
  tagline: 'Pengelompokan berbasis kepadatan titik yang mampu menemukan klaster non-linear dan mendeteksi outlier.',

  history: {
    inventors: ['Martin Ester', 'Hans-Peter Kriegel', 'Jörg Sander', 'Xiaowei Xu'],
    year: 1996,
    institutionOrContext: 'University of Munich (LMU)',
    backgroundContext:
      'DBSCAN dirancang pada tahun 1996 sebagai solusi atas keterbatasan K-Means yang selalu memaksa setiap titik masuk ke klaster berbentuk bulat. DBSCAN tidak memerlukan jumlah klaster k di awal dan otomatis menandai titik terpencil sebagai Noise.',
    originalPaper: {
      title: 'A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise',
      publishedIn: 'Proceedings of the 2nd International Conference on Knowledge Discovery and Data Mining (KDD-96)',
      year: 1996,
    },
  },

  description: {
    overview:
      'DBSCAN mengelompokkan titik berdasarkan dua parameter: radius epsilon (ε) dan jumlah tetangga minimum (MinPts). Titik diklasifikasikan menjadi Core Point, Border Point, atau Noise.',
    workflow: [
      {
        stepNumber: 1,
        title: 'Hitung Tetangga dalam Radius ε',
        description: 'Untuk setiap titik yang belum dikunjungi, cari semua titik lain dalam jarak Euclidean ≤ ε.',
      },
      {
        stepNumber: 2,
        title: 'Identifikasi Core Point & Ekspansi Klaster',
        description: 'Jika jumlah tetangga ≥ MinPts, titik menjadi Core Point dan membuka klaster baru.',
      },
      {
        stepNumber: 3,
        title: 'Tandai Border Point & Noise',
        description: 'Titik di pinggir klaster menjadi Border Point; titik terisolasi ditandai Noise.',
      },
    ],
    howItWorks:
      'Klaster tumbuh secara berantai dari satu Core Point ke Core Point tetangganya hingga tidak ada lagi titik padat yang terjangkau.',
    realWorldUseCases: [
      'Deteksi anomali dan transaksi penipuan (fraud detection).',
      'Pengelompokan titik GPS / hotspot kemacetan kota.',
      'Segmentasi citra dan pembersihan noise pada data sensor.',
    ],
    advantages: [
      'Tidak perlu menentukan jumlah klaster k di awal.',
      'Tahan terhadap outlier dan mampu membentuk klaster sembarang bentuk.',
    ],
    limitations: [
      'Kesulitan jika dataset memiliki klaster dengan kepadatan sangat berbeda.',
      'Sensitif terhadap pemilihan nilai ε dan MinPts.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'FOR each unvisited point P in Dataset DO', indent: 0 },
    { lineNumber: 2, code: '  Neighbors = regionQuery(P, eps)', indent: 1 },
    { lineNumber: 3, code: '  IF |Neighbors| < minPts THEN mark P as NOISE', indent: 1 },
    { lineNumber: 4, code: '  ELSE expandCluster(P, Neighbors, clusterId++)', indent: 1 },
    { lineNumber: 5, code: '    mark P as CORE; absorb reachable points', indent: 2 },
  ],

  quizzes: [
    {
      id: 'dbscan-q1',
      question: 'Apa syarat suatu titik P disebut sebagai Core Point di DBSCAN?',
      options: [
        'Memiliki jarak terdekat dengan centroid',
        'Memiliki minimal MinPts tetangga (termasuk dirinya) di dalam radius ε',
        'Tidak memiliki tetangga sama sekali',
        'Selalu berada di tengah koordinat (50, 50)',
      ],
      correctIndex: 1,
      explanation: 'Core Point adalah titik yang memiliki jumlah tetangga ≥ MinPts dalam radius ε.',
    },
  ],

  defaultParams: {
    eps: 12,
    minPts: 3,
  },

  generateSteps(params) {
    const { eps, minPts } = params;
    const points: DBSCANPoint[] = RAW_POINTS.map((p) => ({
      ...p,
      cluster: -1,
      role: 'unvisited',
    }));

    const dist = (a: DBSCANPoint, b: DBSCANPoint) => Math.hypot(a.x - b.x, a.y - b.y);
    const regionQuery = (p: DBSCANPoint) => points.filter((q) => dist(p, q) <= eps);

    const steps: DBSCANStepState[] = [];
    const snapshot = (
      title: string,
      description: string,
      line: number,
      activePointId: number | null,
      clusterCount: number,
      isTerminal = false
    ) => {
      steps.push({
        stepIndex: steps.length,
        title,
        description,
        highlightedLineNumber: line,
        points: points.map((pt) => ({ ...pt })),
        activePointId,
        eps,
        minPts,
        clusterCount,
        noiseCount: points.filter((pt) => pt.role === 'noise').length,
        isTerminal,
        mathCalculations: {
          Radius_Eps: eps,
          MinPts: minPts,
          Klaster_Terbentuk: clusterCount,
          Titik_Noise: points.filter((pt) => pt.role === 'noise').length,
        },
      });
    };

    snapshot(
      'Inisialisasi Titik Spasial',
      `Memuat ${points.length} titik 2D dengan parameter ε = ${eps} dan MinPts = ${minPts}.`,
      1,
      null,
      0
    );

    let clusterId = 0;
    for (const p of points) {
      if (p.role !== 'unvisited') continue;
      const neighbors = regionQuery(p);

      if (neighbors.length < minPts) {
        p.role = 'noise';
        p.cluster = -1;
        snapshot(
          `Titik #${p.id} Ditandai Noise`,
          `Hanya ditemukan ${neighbors.length} titik dalam radius ε=${eps} (< MinPts=${minPts}).`,
          3,
          p.id,
          clusterId
        );
      } else {
        const cid = clusterId++;
        p.role = 'core';
        p.cluster = cid;

        const queue = [...neighbors];
        while (queue.length > 0) {
          const q = queue.shift()!;
          if (q.role === 'noise') {
            q.role = 'border';
            q.cluster = cid;
          }
          if (q.role !== 'unvisited') continue;

          q.cluster = cid;
          const qNeighbors = regionQuery(q);
          if (qNeighbors.length >= minPts) {
            q.role = 'core';
            queue.push(...qNeighbors);
          } else {
            q.role = 'border';
          }
        }

        snapshot(
          `Ekspansi Klaster #${cid + 1} dari Core Point #${p.id}`,
          `Titik #${p.id} memiliki ${neighbors.length} tetangga (≥ ${minPts}) dan memperluas klaster #${cid + 1}.`,
          5,
          p.id,
          clusterId
        );
      }
    }

    snapshot(
      'Klasterisasi Kepadatan Selesai',
      `Terbentuk ${clusterId} klaster padat dan ${points.filter((pt) => pt.role === 'noise').length} titik terisolasi sebagai Noise.`,
      5,
      null,
      clusterId,
      true
    );

    return steps;
  },
};

