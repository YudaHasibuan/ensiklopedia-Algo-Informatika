import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface DataPoint {
  id: number;
  x: number;
  y: number;
  cluster: number; // -1 if unassigned
}

export interface Centroid {
  id: number;
  x: number;
  y: number;
  color: string;
  previousX?: number;
  previousY?: number;
}

export interface KMeansStepState extends BaseStepState {
  points: DataPoint[];
  centroids: Centroid[];
  iteration: number;
  inertia: number;
  phase: 'init' | 'assignment' | 'update' | 'converged';
  centroidShiftMax: number;
}

export interface KMeansParams {
  k: number;
  maxIterations: number;
  datasetPreset: 'blobs' | 'random' | 'three_rings';
}

const CLUSTER_COLORS = [
  '#10B981', // Emerald
  '#38BDF8', // Sky Blue
  '#F59E0B', // Amber
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#06B6D4', // Cyan
];

export const kMeansModule: AlgorithmModule<KMeansParams, KMeansStepState> = {
  id: 'k-means',
  name: 'K-Means Clustering',
  shortName: 'K-Means',
  domain: 'data-mining',
  difficulty: 'beginner',
  estimatedTimeMinutes: 15,
  tagline: 'Algoritma pengelompokan data tanpa pengawasan (unsupervised) berbasis centroid dan jarak Euclidean.',

  history: {
    inventors: ['Stuart Lloyd', 'J. MacQueen'],
    year: 1957,
    institutionOrContext: 'Bell Telephone Laboratories & University of California, Berkeley',
    backgroundContext:
      'Gagasan pengelompokan berbasis kuantisasi sinyal pertama kali dirumuskan oleh Stuart Lloyd di Bell Labs pada tahun 1957 sebagai teknik modulasi kode pulsa (PCM), meski makalah lengkapnya baru dipublikasikan secara umum pada tahun 1982. Istilah "k-means" sendiri pertama kali dicetuskan dan dipopulerkan oleh matematikawan J. MacQueen pada tahun 1967 dalam Simposium Matematika dan Probabilitas Berkeley ke-5.',
    originalPaper: {
      title: 'Some Methods for Classification and Analysis of Multivariate Observations',
      publishedIn: 'Proceedings of the 5th Berkeley Symposium on Mathematical Statistics and Probability',
      year: 1967,
    },
  },

  description: {
    overview:
      'K-Means adalah algoritma pembelajaran tanpa pengawasan (unsupervised learning) yang bertujuan mengelompokkan n data observasi ke dalam k klaster terpisah, di mana setiap data menjadi bagian dari klaster dengan rata-rata (centroid) terdekat.',
    workflow: [
      {
        stepNumber: 1,
        title: 'Penentuan Jumlah Klaster (k) & Inisialisasi Centroid',
        description:
          'Pengguna memilih jumlah k kelompok. Sebanyak k titik acak dipilih dari ruang data sebagai pusat klaster awal (centroid).',
      },
      {
        stepNumber: 2,
        title: 'Tahap Penugasan Klaster (Assignment Step)',
        description:
          'Setiap titik data menghitung jarak Euclidean ke seluruh k centroid. Titik kemudian ditugaskan ke klaster yang memiliki centroid paling dekat.',
      },
      {
        stepNumber: 3,
        title: 'Tahap Pembaruan Posisi Centroid (Update Step)',
        description:
          'Untuk setiap klaster, koordinat centroid diperbarui dengan menghitung rata-rata aritmatika (mean) dari seluruh posisi titik yang masuk ke klaster tersebut.',
      },
      {
        stepNumber: 4,
        title: 'Uji Konvergensi',
        description:
          'Langkah 2 dan 3 diulang terus menerus hingga posisi centroid tidak lagi berpindah secara signifikan (atau mencapai batas maksimal iterasi).',
      },
    ],
    howItWorks:
      'K-Means berupaya meminimalkan fungsi objektif yang disebut Inersia (Within-Cluster Sum of Squares / WCSS), yaitu jumlah kuadrat jarak antara tiap titik dengan centroid klasternya. Metrik jarak standar yang dipakai adalah Jarak Euclidean: d(p, c) = sqrt((x_p - x_c)^2 + (y_p - y_c)^2). Algoritma dijamin akan konvergen ke minimum lokal, meski hasil akhirnya bisa dipengaruhi oleh posisi inisialisasi awal centroid.',
    realWorldUseCases: [
      'Segmentasi Pelanggan (Customer Segmentation berdasarkan perilaku belanja)',
      'Kompresi Gambar (Color Quantization dari ribuan warna menjadi k palet)',
      'Pengelompokan Dokumen & Analisis Topik Berita',
      'Deteksi Anomali pada Transaksi Finansial',
    ],
    advantages: [
      'Sangat cepat dan memiliki kompleksitas waktu linear O(n * k * I).',
      'Mudah dipahami, diimplementasikan, dan diinterpretasikan hasilnya.',
      'Sangat efisien untuk dataset berskala besar.',
    ],
    limitations: [
      'Pengguna harus menentukan nilai k secara manual di awal (dapat dibantu metode Elbow).',
      'Sensitif terhadap nilai pencilan (outliers) dan posisi inisialisasi awal centroid.',
      'Hanya optimal untuk bentuk klaster yang cenderung bulat simetris (spherical).',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'function KMeans(dataset, k, max_iter):', indent: 0 },
    { lineNumber: 2, code: 'centroids = initialize_random_centroids(dataset, k)', indent: 1 },
    { lineNumber: 3, code: 'for iter from 1 to max_iter:', indent: 1 },
    { lineNumber: 4, code: '  // Fase 1: Penugasan Titik ke Centroid Terdekat', indent: 1 },
    { lineNumber: 5, code: '  for each point in dataset:', indent: 2 },
    { lineNumber: 6, code: '    point.cluster = argmin(distance(point, c) for c in centroids)', indent: 3 },
    { lineNumber: 7, code: '  // Fase 2: Hitung Ulang Titik Pusat (Rata-rata)', indent: 1 },
    { lineNumber: 8, code: '  shifts = []', indent: 2 },
    { lineNumber: 9, code: '  for each cluster_id in 0..k-1:', indent: 2 },
    { lineNumber: 10, code: '    assigned_points = get_points_by_cluster(cluster_id)', indent: 3 },
    { lineNumber: 11, code: '    new_centroid = mean(assigned_points)', indent: 3 },
    { lineNumber: 12, code: '    shifts.append(distance(centroids[cluster_id], new_centroid))', indent: 3 },
    { lineNumber: 13, code: '    centroids[cluster_id] = new_centroid', indent: 3 },
    { lineNumber: 14, code: '  if max(shifts) < convergence_threshold: break', indent: 2 },
    { lineNumber: 15, code: 'return centroids, clusters', indent: 1 },
  ],

  quizzes: [
    {
      id: 'km-q1',
      question: 'K-Means tergolong dalam jenis pembelajaran mesin yang mana?',
      options: [
        'Supervised Learning (Pembelajaran Terarah)',
        'Unsupervised Learning (Pembelajaran Tak Terarah)',
        'Reinforcement Learning (Pembelajaran Berbasis Penguatan)',
        'Semi-supervised Learning',
      ],
      correctIndex: 1,
      explanation:
        'K-Means adalah algoritma Unsupervised Learning karena mengelompokkan data berdasarkan pola kemiripan fitur tanpa membutuhkan label target sebelumnya.',
    },
    {
      id: 'km-q2',
      question: 'Metode apa yang paling populer digunakan untuk membantu memilih jumlah k terbaik?',
      options: ['Metode Elbow', 'Metode Cross-Validation', 'Metode Backpropagation', 'Metode Heuristik Manhattan'],
      correctIndex: 0,
      explanation:
        'Metode Elbow mengamati grafik penurunan nilai Inersia terhadap nilai k; titik di mana penurunan inersia mulai melandai ("siku") dipilih sebagai k optimal.',
    },
    {
      id: 'km-q3',
      question: 'Bagaimana koordinat centroid baru dihitung pada tahap pembaruan (Update Step)?',
      options: [
        'Dipilih titik paling acak di dalam klaster',
        'Dihitung nilai rata-rata (mean) dari semua koordinat titik dalam klaster tersebut',
        'Dipilih titik yang memiliki jarak terjauh',
        'Menggunakan rumus fungsi aktivasi Sigmoid',
      ],
      correctIndex: 1,
      explanation:
        'Centroid diperbarui dengan mengambil nilai rata-rata aritmetika posisi (mean X dan mean Y) dari seluruh titik anggota klaster tersebut.',
    },
  ],

  defaultParams: {
    k: 3,
    maxIterations: 10,
    datasetPreset: 'blobs',
  },

  generateSteps: (params: KMeansParams): KMeansStepState[] => {
    const { k, maxIterations } = params;

    // Generate deterministic 2D points clustered in 3 distinct zones
    const seedPoints: DataPoint[] = [
      // Cluster 1 (Left-bottom)
      { id: 1, x: 22, y: 35, cluster: -1 },
      { id: 2, x: 28, y: 40, cluster: -1 },
      { id: 3, x: 18, y: 28, cluster: -1 },
      { id: 4, x: 25, y: 22, cluster: -1 },
      { id: 5, x: 32, y: 34, cluster: -1 },
      { id: 6, x: 15, y: 38, cluster: -1 },
      { id: 7, x: 20, y: 45, cluster: -1 },
      { id: 8, x: 29, y: 26, cluster: -1 },

      // Cluster 2 (Center-top)
      { id: 9, x: 50, y: 78, cluster: -1 },
      { id: 10, x: 56, y: 84, cluster: -1 },
      { id: 11, x: 44, y: 72, cluster: -1 },
      { id: 12, x: 62, y: 80, cluster: -1 },
      { id: 13, x: 48, y: 88, cluster: -1 },
      { id: 14, x: 53, y: 70, cluster: -1 },
      { id: 15, x: 58, y: 75, cluster: -1 },
      { id: 16, x: 42, y: 82, cluster: -1 },

      // Cluster 3 (Right-bottom)
      { id: 17, x: 75, y: 30, cluster: -1 },
      { id: 18, x: 82, y: 36, cluster: -1 },
      { id: 19, x: 70, y: 25, cluster: -1 },
      { id: 20, x: 86, y: 28, cluster: -1 },
      { id: 21, x: 78, y: 42, cluster: -1 },
      { id: 22, x: 88, y: 38, cluster: -1 },
      { id: 23, x: 72, y: 35, cluster: -1 },
      { id: 24, x: 80, y: 22, cluster: -1 },
    ];

    // Initial centroids chosen intentionally across the canvas
    const initCentroids: Centroid[] = [
      { id: 0, x: 30, y: 70, color: CLUSTER_COLORS[0] },
      { id: 1, x: 60, y: 40, color: CLUSTER_COLORS[1] },
      { id: 2, x: 70, y: 80, color: CLUSTER_COLORS[2] },
    ].slice(0, k);

    // If k > 3, add more centroids deterministically
    while (initCentroids.length < k) {
      const idx = initCentroids.length;
      initCentroids.push({
        id: idx,
        x: 20 + idx * 15,
        y: 50,
        color: CLUSTER_COLORS[idx % CLUSTER_COLORS.length],
      });
    }

    const calcDistance = (x1: number, y1: number, x2: number, y2: number) => {
      return Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
    };

    const calculateInertia = (pts: DataPoint[], cents: Centroid[]): number => {
      let total = 0;
      for (const p of pts) {
        if (p.cluster >= 0 && p.cluster < cents.length) {
          const c = cents[p.cluster];
          total += (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
        }
      }
      return Number(total.toFixed(1));
    };

    const steps: KMeansStepState[] = [];
    let currentCentroids: Centroid[] = initCentroids.map((c) => ({ ...c }));
    let currentPoints: DataPoint[] = seedPoints.map((p) => ({ ...p }));

    // Step 0: Inisialisasi
    const initialInertia = calculateInertia(currentPoints, currentCentroids);
    steps.push({
      stepIndex: 0,
      title: `Inisialisasi ${k} Centroid Awal`,
      description: `Sebanyak k=${k} centroid awal ditempatkan di bidang koordinat data. Seluruh ${currentPoints.length} titik data belum memiliki keanggotaan klaster.`,
      highlightedLineNumber: 2,
      mathCalculations: {
        'Jumlah Klaster (k)': k,
        'Total Titik Data (N)': currentPoints.length,
        'Centroid 1': `(${currentCentroids[0].x}, ${currentCentroids[0].y})`,
        'Centroid 2': `(${currentCentroids[1].x}, ${currentCentroids[1].y})`,
        'Centroid 3': currentCentroids[2] ? `(${currentCentroids[2].x}, ${currentCentroids[2].y})` : '-',
      },
      points: currentPoints.map((p) => ({ ...p })),
      centroids: currentCentroids.map((c) => ({ ...c })),
      iteration: 0,
      inertia: initialInertia,
      phase: 'init',
      centroidShiftMax: 0,
    });

    let stepCounter = 1;

    for (let iter = 1; iter <= maxIterations; iter++) {
      // 1. Assignment Phase
      let assignmentChanges = 0;
      const assignedPoints = currentPoints.map((p) => {
        let minDist = Infinity;
        let chosenCluster = 0;

        currentCentroids.forEach((c) => {
          const dist = calcDistance(p.x, p.y, c.x, c.y);
          if (dist < minDist) {
            minDist = dist;
            chosenCluster = c.id;
          }
        });

        if (p.cluster !== chosenCluster) {
          assignmentChanges++;
        }

        return { ...p, cluster: chosenCluster };
      });

      currentPoints = assignedPoints;
      const assignedInertia = calculateInertia(currentPoints, currentCentroids);

      steps.push({
        stepIndex: stepCounter++,
        title: `Iterasi ${iter}: Penugasan Titik ke Centroid Terdekat`,
        description: `Setiap titik menghitung jarak Euclidean ke seluruh ${k} centroid. Titik diberi warna sesuai centroid terdekatnya. Nilai inersia saat ini = ${assignedInertia}.`,
        highlightedLineNumber: 6,
        mathCalculations: {
          'Iterasi Saat Ini': iter,
          'Fase': 'Penugasan Klaster (Assignment)',
          'Perubahan Anggota': `${assignmentChanges} titik berpindah`,
          'Inersia WCSS': assignedInertia,
        },
        points: currentPoints.map((p) => ({ ...p })),
        centroids: currentCentroids.map((c) => ({ ...c })),
        iteration: iter,
        inertia: assignedInertia,
        phase: 'assignment',
        centroidShiftMax: 0,
      });

      // 2. Update Phase (Calculate Mean)
      let maxShift = 0;
      const updatedCentroids = currentCentroids.map((c) => {
        const clusterMembers = currentPoints.filter((p) => p.cluster === c.id);
        if (clusterMembers.length === 0) {
          return { ...c };
        }

        const avgX = clusterMembers.reduce((sum, p) => sum + p.x, 0) / clusterMembers.length;
        const avgY = clusterMembers.reduce((sum, p) => sum + p.y, 0) / clusterMembers.length;

        const shift = calcDistance(c.x, c.y, avgX, avgY);
        if (shift > maxShift) maxShift = shift;

        return {
          ...c,
          previousX: c.x,
          previousY: c.y,
          x: Number(avgX.toFixed(1)),
          y: Number(avgY.toFixed(1)),
        };
      });

      currentCentroids = updatedCentroids;
      const updatedInertia = calculateInertia(currentPoints, currentCentroids);

      steps.push({
        stepIndex: stepCounter++,
        title: `Iterasi ${iter}: Pembaruan Posisi Rerata Centroid`,
        description: `Centroid digeser ke titik rata-rata (mean) dari seluruh anggotanya. Pergeseran centroid maksimum pada iterasi ini adalah Δ=${maxShift.toFixed(
          2
        )}.`,
        highlightedLineNumber: 13,
        mathCalculations: {
          'Iterasi Saat Ini': iter,
          'Fase': 'Pembaruan Centroid (Mean Calculation)',
          'Pergeseran Maksimum Δ': maxShift.toFixed(2),
          'Inersia WCSS Baru': updatedInertia,
        },
        points: currentPoints.map((p) => ({ ...p })),
        centroids: currentCentroids.map((c) => ({ ...c })),
        iteration: iter,
        inertia: updatedInertia,
        phase: 'update',
        centroidShiftMax: Number(maxShift.toFixed(2)),
      });

      // Check convergence threshold
      if (maxShift < 0.1 || assignmentChanges === 0) {
        steps.push({
          stepIndex: stepCounter++,
          title: `Konvergensi Tercapai pada Iterasi ${iter}!`,
          description: `Pergeseran centroid telah berada di bawah batas toleransi (Δ < 0.1). Algoritma dinyatakan stabil dan selesai mengelompokkan data.`,
          highlightedLineNumber: 14,
          mathCalculations: {
            'Status': 'KONVERGEN (Selesai)',
            'Total Iterasi': iter,
            'Inersia Akhir WCSS': updatedInertia,
            'Stabilitas Posisi': 'Centroid Stabil',
          },
          points: currentPoints.map((p) => ({ ...p })),
          centroids: currentCentroids.map((c) => ({ ...c })),
          iteration: iter,
          inertia: updatedInertia,
          phase: 'converged',
          centroidShiftMax: 0,
          isTerminal: true,
        });
        break;
      }
    }

    return steps;
  },
};
