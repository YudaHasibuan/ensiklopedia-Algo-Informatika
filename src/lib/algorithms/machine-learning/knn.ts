import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface KNNPoint {
  id: number;
  x: number;
  y: number;
  label: 'A' | 'B';
  distanceToQuery?: number;
  isNeighbor?: boolean;
}

export interface KNNStepState extends BaseStepState {
  trainingPoints: KNNPoint[];
  queryPoint: { x: number; y: number };
  k: number;
  selectedNeighbors: KNNPoint[];
  predictedClass: 'A' | 'B' | null;
  votes: { classA: number; classB: number };
  radius: number;
}

export interface KNNParams {
  k: number;
  queryX: number;
  queryY: number;
  metric: 'euclidean' | 'manhattan';
}

export const knnModule: AlgorithmModule<KNNParams, KNNStepState> = {
  id: 'knn',
  name: 'K-Nearest Neighbors (KNN)',
  shortName: 'KNN',
  domain: 'machine-learning',
  difficulty: 'beginner',
  estimatedTimeMinutes: 15,
  tagline: 'Algoritma klasifikasi terawasi (supervised) berbasis analogi kedekatan dan pemungutan suara mayoritas.',

  history: {
    inventors: ['Evelyn Fix', 'Joseph Hodges Jr.', 'Thomas Cover', 'Peter Hart'],
    year: 1951,
    institutionOrContext: 'US Air Force School of Aviation Medicine & Stanford University',
    backgroundContext:
      'Konsep dasar klasifikasi non-parametrik pertama kali diajukan oleh dua peneliti Evelyn Fix dan Joseph Hodges Jr. dalam laporan penelitian Angkatan Udara AS tahun 1951. Selanjutnya pada tahun 1967, Thomas Cover dan Peter Hart menerbitkan makalah fundamental yang membuktikan secara matematis bahwa tingkat kesalahan KNN dengan k=1 tidak pernah melebihi dua kali tingkat kesalahan Bayes minimum.',
    originalPaper: {
      title: 'Nearest Neighbor Pattern Classification',
      publishedIn: 'IEEE Transactions on Information Theory (Vol. 13, No. 1)',
      year: 1967,
    },
  },

  description: {
    overview:
      'K-Nearest Neighbors (KNN) adalah algoritma pembelajaran terawasi (supervised learning) berbasis memori (lazy learner). Algoritma ini tidak membentuk model matematis abstrak selama fase pelatihan, melainkan menyimpan seluruh data latih dan baru melakukan komputasi klasifikasi saat menerima data uji baru dengan mencari k tetangga terdekat.',
    workflow: [
      {
        stepNumber: 1,
        title: 'Penentuan Nilai k & Masukan Data Uji',
        description:
          'Pengguna memilih jumlah tetangga terdekat (k) yang ganjil untuk menghindari hasil voting seri, serta menetapkan koordinat titik data baru yang ingin diprediksi.',
      },
      {
        stepNumber: 2,
        title: 'Perhitungan Jarak ke Seluruh Data Latih',
        description:
          'Algoritma menghitung jarak (misal Jarak Euclidean) antara titik uji terhadap setiap titik data yang ada di dataset latih.',
      },
      {
        stepNumber: 3,
        title: 'Pengurutan & Pemilihan k Tetangga Terdekat',
        description:
          'Seluruh data latih diurutkan dari jarak terkecil ke terbesar. Sebanyak k titik dengan jarak terpendek dipilih sebagai tetangga acuan.',
      },
      {
        stepNumber: 4,
        title: 'Voting Mayoritas & Penetapan Label',
        description:
          'Dilakukan pemungutan suara (majority voting) dari kelas yang dimiliki oleh k tetangga tersebut. Kelas dengan suara terbanyak menjadi label prediksi akhir.',
      },
    ],
    howItWorks:
      'Prinsip intuisinya sederhana: "Burung dengan bulu yang sama akan terbang bersama" (titik data yang berdekatan cenderung memiliki sifat yang serupa). Jarak Euclidean dihitung dengan: d(X, Y) = sqrt((x_1 - y_1)^2 + (x_2 - y_2)^2). Nilai k yang terlalu kecil rentan terhadap noise (overfitting), sementara k yang terlalu besar dapat mengaburkan batas keputusan antar kelas (underfitting).',
    realWorldUseCases: [
      'Sistem Rekomendasi Film dan Produk (mencari pengguna dengan preferensi serupa)',
      'Pengenalan Karakter Tulisan Tangan (Optical Character Recognition - OCR)',
      'Diagnosa Medis Sederhana (menentukan risiko penyakit berdasarkan profil pasien)',
      'Penyaringan Email Spam berbasis Kemiripan Fitur Teks',
    ],
    advantages: [
      'Sangat sederhana, intuitif, dan tidak membutuhkan waktu pelatihan (training phase time = 0).',
      'Mudah beradaptasi dengan penambahan data latih baru.',
      'Sangat efektif untuk data dengan hubungan batas non-linear.',
    ],
    limitations: [
      'Waktu inferensi lambat pada dataset masif karena harus menghitung jarak ke seluruh data.',
      'Sangat sensitif terhadap perbedaan skala fitur (wajib normalisasi Min-Max atau Standarisasi).',
      'Rentan terhadap Kutukan Dimensi (Curse of Dimensionality).',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'function KNN_Predict(train_data, query_point, k):', indent: 0 },
    { lineNumber: 2, code: 'distances = []', indent: 1 },
    { lineNumber: 3, code: 'for each point in train_data:', indent: 1 },
    { lineNumber: 4, code: '  dist = euclidean_distance(query_point, point)', indent: 2 },
    { lineNumber: 5, code: '  distances.append((point, dist))', indent: 2 },
    { lineNumber: 6, code: 'sorted_distances = sort_by_distance(distances)', indent: 1 },
    { lineNumber: 7, code: 'k_nearest = sorted_distances[0:k]', indent: 1 },
    { lineNumber: 8, code: 'votes = count_labels_frequency(k_nearest)', indent: 1 },
    { lineNumber: 9, code: 'predicted_label = get_majority_vote(votes)', indent: 1 },
    { lineNumber: 10, code: 'return predicted_label', indent: 1 },
  ],

  quizzes: [
    {
      id: 'knn-q1',
      question: 'Mengapa KNN sering disebut sebagai "Lazy Learner" (Pembelajar Malas)?',
      options: [
        'Karena algoritma ini sangat lambat saat komputasi',
        'Karena tidak ada fase pelatihan model eksplisit; semua perhitungan baru dilakukan saat data uji masuk',
        'Karena hanya dapat bekerja pada dataset yang sangat sedikit',
        'Karena menggunakan fungsi jarak yang sederhana',
      ],
      correctIndex: 1,
      explanation:
        'KNN disebut Lazy Learner karena algoritma ini hanya menghafal data latih dan menunda seluruh proses komputasi hingga ada kueri prediksi baru.',
    },
    {
      id: 'knn-q2',
      question: 'Apa dampak memilih nilai k yang terlalu kecil (misalnya k=1)?',
      options: [
        'Model menjadi terlalu rentan terhadap outlier/noise (Overfitting)',
        'Model menghasilkan prediksi yang selalu konstan',
        'Model menjadi Underfitting',
        'Komputasi menjadi lebih lambat',
      ],
      correctIndex: 0,
      explanation:
        'Jika k=1, keputusan sepenuhnya ditentukan oleh satu tetangga terdekat, sehingga sebuah titik pencilan (outlier) dapat merusak prediksi secara drastis.',
    },
    {
      id: 'knn-q3',
      question: 'Mengapa normalisasi fitur (skalasi) sangat penting sebelum menjalankan KNN?',
      options: [
        'Agar jumlah k bertambah otomatis',
        'Agar fitur dengan rentang nilai besar tidak mendominasi perhitungan jarak',
        'Untuk mengubah data kategorikal menjadi gambar',
        'Agar algoritma tidak memerlukan memori',
      ],
      correctIndex: 1,
      explanation:
        'Perhitungan jarak Euclidean memperlakukan semua sumbu sama; jika fitur X bernilai 1.000–10.000 (gaji) dan fitur Y bernilai 1–5 (peringkat), maka sumbu X akan mendominasi 99% jarak.',
    },
  ],

  defaultParams: {
    k: 3,
    queryX: 52,
    queryY: 48,
    metric: 'euclidean',
  },

  generateSteps: (params: KNNParams): KNNStepState[] => {
    const { k, queryX, queryY } = params;

    // Deterministic dataset with two classes (A: Alpha/Blue, B: Beta/Orange)
    const baseDataset: KNNPoint[] = [
      // Class A points (Bottom-left & Center)
      { id: 1, x: 25, y: 30, label: 'A' },
      { id: 2, x: 35, y: 40, label: 'A' },
      { id: 3, x: 30, y: 55, label: 'A' },
      { id: 4, x: 42, y: 35, label: 'A' },
      { id: 5, x: 45, y: 45, label: 'A' },
      { id: 6, x: 20, y: 45, label: 'A' },
      { id: 7, x: 38, y: 25, label: 'A' },

      // Class B points (Top-right & Right)
      { id: 8, x: 65, y: 60, label: 'B' },
      { id: 9, x: 75, y: 70, label: 'B' },
      { id: 10, x: 58, y: 65, label: 'B' },
      { id: 11, x: 68, y: 50, label: 'B' },
      { id: 12, x: 80, y: 55, label: 'B' },
      { id: 13, x: 60, y: 78, label: 'B' },
      { id: 14, x: 72, y: 82, label: 'B' },
    ];

    const calcDist = (x1: number, y1: number, x2: number, y2: number) => {
      return Number(Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2).toFixed(1));
    };

    const steps: KNNStepState[] = [];

    // Step 0: Initial Query Placement
    steps.push({
      stepIndex: 0,
      title: 'Penempatan Titik Uji Baru (Query Point)',
      description: `Titik uji baru ditempatkan pada koordinat (${queryX}, ${queryY}). Dataset latih terdiri dari 7 sampel Kelas A dan 7 sampel Kelas B. Target evaluasi: k=${k} tetangga.`,
      highlightedLineNumber: 1,
      mathCalculations: {
        'Koordinat Query (X, Y)': `(${queryX}, ${queryY})`,
        'Jumlah Tetangga (k)': k,
        'Total Data Latih': baseDataset.length,
        'Status Prediksi': 'Menunggu Perhitungan Jarak',
      },
      trainingPoints: baseDataset.map((p) => ({ ...p })),
      queryPoint: { x: queryX, y: queryY },
      k,
      selectedNeighbors: [],
      predictedClass: null,
      votes: { classA: 0, classB: 0 },
      radius: 0,
    });

    // Step 1: Calculate Distances to all points
    const pointsWithDist = baseDataset.map((p) => ({
      ...p,
      distanceToQuery: calcDist(p.x, p.y, queryX, queryY),
    }));

    steps.push({
      stepIndex: 1,
      title: 'Perhitungan Jarak Euclidean ke Seluruh Sampel Latih',
      description: `Jarak Euclidean dihitung dari titik kueri (${queryX}, ${queryY}) ke seluruh ${pointsWithDist.length} titik data latih menggunakan formula d = sqrt(Δx² + Δy²).`,
      highlightedLineNumber: 4,
      mathCalculations: {
        'Metrik Jarak': 'Jarak Euclidean 2D',
        'Contoh Jarak Titik #4 (Kelas A)': `${pointsWithDist[3].distanceToQuery}`,
        'Contoh Jarak Titik #10 (Kelas B)': `${pointsWithDist[9].distanceToQuery}`,
      },
      trainingPoints: pointsWithDist.map((p) => ({ ...p })),
      queryPoint: { x: queryX, y: queryY },
      k,
      selectedNeighbors: [],
      predictedClass: null,
      votes: { classA: 0, classB: 0 },
      radius: 0,
    });

    // Step 2: Sort and Select K Nearest Neighbors
    const sortedPoints = [...pointsWithDist].sort(
      (a, b) => (a.distanceToQuery ?? 0) - (b.distanceToQuery ?? 0)
    );
    const kNearest = sortedPoints.slice(0, k);
    const maxRadius = kNearest[kNearest.length - 1]?.distanceToQuery ?? 10;

    const markedPoints = pointsWithDist.map((p) => ({
      ...p,
      isNeighbor: kNearest.some((kn) => kn.id === p.id),
    }));

    let votesA = 0;
    let votesB = 0;
    kNearest.forEach((kn) => {
      if (kn.label === 'A') votesA++;
      else votesB++;
    });

    steps.push({
      stepIndex: 2,
      title: `Pemilihan ${k} Tetangga Terdekat (Top-${k} Nearest)`,
      description: `Dipilih ${k} titik dengan jarak terpendek. Radius lingkaran tetangga membesar hingga r=${maxRadius}. Dari ${k} tetangga: ${votesA} adalah Kelas A dan ${votesB} adalah Kelas B.`,
      highlightedLineNumber: 7,
      mathCalculations: {
        'Radius Lingkup Tetangga (r)': maxRadius,
        'Tetangga Terpilih': kNearest.map((n) => `#${n.id} (Kelas ${n.label}, d=${n.distanceToQuery})`).join(', '),
        'Suara Kelas A': votesA,
        'Suara Kelas B': votesB,
      },
      trainingPoints: markedPoints,
      queryPoint: { x: queryX, y: queryY },
      k,
      selectedNeighbors: kNearest,
      predictedClass: null,
      votes: { classA: votesA, classB: votesB },
      radius: maxRadius,
    });

    // Step 3: Majority Voting & Final Prediction
    const winner: 'A' | 'B' = votesA >= votesB ? 'A' : 'B';
    steps.push({
      stepIndex: 3,
      title: `Hasil Voting Mayoritas: Diprediksi Sebagai Kelas ${winner}`,
      description: `Berdasarkan pemungutan suara terbanyak dari ${k} tetangga terdekat, titik kueri (${queryX}, ${queryY}) resmi diklasifikasikan sebagai Kelas ${winner} (${
        winner === 'A' ? votesA : votesB
      } suara lawan ${winner === 'A' ? votesB : votesA} suara).`,
      highlightedLineNumber: 9,
      mathCalculations: {
        'Hasil Klasifikasi': `Kelas ${winner}`,
        'Persentase Keyakinan': `${((Math.max(votesA, votesB) / k) * 100).toFixed(0)}%`,
        'Total Suara': `${votesA} A vs ${votesB} B`,
        'Status Selesai': 'KLASIFIKASI SELESAI',
      },
      trainingPoints: markedPoints,
      queryPoint: { x: queryX, y: queryY },
      k,
      selectedNeighbors: kNearest,
      predictedClass: winner,
      votes: { classA: votesA, classB: votesB },
      radius: maxRadius,
      isTerminal: true,
    });

    return steps;
  },
};
