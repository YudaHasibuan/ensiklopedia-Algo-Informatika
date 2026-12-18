import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface SAWCriterion {
  id: string;
  name: string;
  type: 'benefit' | 'cost';
  weight: number;
}

export interface SAWAlternative {
  id: string;
  name: string;
  values: number[];
}

export interface SAWParams {
  preset: 'laptop' | 'karyawan';
  weightProfile: 'balanced' | 'cost_focus';
}

export interface SAWStepState extends BaseStepState {
  criteria: SAWCriterion[];
  alternatives: SAWAlternative[];
  normalizedMatrix: number[][];
  scores: { id: string; name: string; score: number; rank: number }[];
  activeCriterionIndex: number;
  phase: 'raw' | 'normalize' | 'weight' | 'rank';
}

function getDataset(preset: 'laptop' | 'karyawan', weightProfile: 'balanced' | 'cost_focus') {
  if (preset === 'karyawan') {
    const weights = weightProfile === 'cost_focus' ? [0.2, 0.25, 0.4, 0.15] : [0.35, 0.3, 0.2, 0.15];
    return {
      criteria: [
        { id: 'C1', name: 'Kinerja', type: 'benefit' as const, weight: weights[0] },
        { id: 'C2', name: 'Kehadiran', type: 'benefit' as const, weight: weights[1] },
        { id: 'C3', name: 'Keterlambatan', type: 'cost' as const, weight: weights[2] },
        { id: 'C4', name: 'Sertifikasi', type: 'benefit' as const, weight: weights[3] },
      ],
      alternatives: [
        { id: 'A1', name: 'Raka Pratama', values: [88, 95, 4, 3] },
        { id: 'A2', name: 'Siti Rahma', values: [92, 90, 2, 4] },
        { id: 'A3', name: 'Bima Wijaya', values: [85, 98, 1, 2] },
        { id: 'A4', name: 'Dina Kusuma', values: [90, 88, 5, 5] },
      ],
    };
  }

  const weights = weightProfile === 'cost_focus' ? [0.45, 0.2, 0.2, 0.15] : [0.25, 0.3, 0.25, 0.2];
  return {
    criteria: [
      { id: 'C1', name: 'Harga (Juta)', type: 'cost' as const, weight: weights[0] },
      { id: 'C2', name: 'RAM (GB)', type: 'benefit' as const, weight: weights[1] },
      { id: 'C3', name: 'Baterai (Jam)', type: 'benefit' as const, weight: weights[2] },
      { id: 'C4', name: 'Skor CPU', type: 'benefit' as const, weight: weights[3] },
    ],
    alternatives: [
      { id: 'A1', name: 'ThinkBook Pro', values: [14, 16, 10, 82] },
      { id: 'A2', name: 'ZenAir 14', values: [11, 8, 12, 74] },
      { id: 'A3', name: 'VivoStudio X', values: [18, 32, 8, 94] },
      { id: 'A4', name: 'SwiftLite S', values: [12, 16, 11, 79] },
    ],
  };
}

export const sawModule: AlgorithmModule<SAWParams, SAWStepState> = {
  id: 'saw',
  name: 'SAW (Simple Additive Weighting)',
  shortName: 'SAW (SPK)',
  domain: 'spk',
  difficulty: 'beginner',
  estimatedTimeMinutes: 15,
  tagline: 'Metode penjumlahan terbobot dengan normalisasi matriks keputusan untuk pemeringkatan multi-kriteria.',

  history: {
    inventors: ['C. W. Churchman', 'R. L. Ackoff', 'L. MacCrimmon'],
    year: 1968,
    institutionOrContext: 'Case Institute of Technology & RAND Corporation',
    backgroundContext:
      'Simple Additive Weighting (SAW) dikembangkan sebagai fondasi klasik Multi-Attribute Decision Making (MADM) agar pengambil keputusan dapat membandingkan kriteria dengan satuan berbeda (misalnya harga vs performa) ke dalam skala seragam [0, 1].',
    originalPaper: {
      title: 'Decisionmaking Among Multiple-Attribute Alternatives: A Survey and Consolidated Approach',
      publishedIn: 'RAND Corporation Memorandum RM-4823-ARPA',
      year: 1968,
    },
  },

  description: {
    overview:
      'SAW mencari penjumlahan terbobot dari rating kinerja pada setiap alternatif di semua atribut. Setiap kriteria dinormalisasi berdasarkan sifatnya: Benefit (makin besar makin baik) atau Cost (makin kecil makin baik).',
    workflow: [
      {
        stepNumber: 1,
        title: 'Susun Matriks Keputusan (X)',
        description: 'Kumpulkan nilai setiap alternatif pada seluruh kriteria beserta bobot preferensi W.',
      },
      {
        stepNumber: 2,
        title: 'Normalisasi Matriks (R)',
        description: 'Bagi nilai dengan maksimum kolom untuk Benefit, atau bagi minimum kolom dengan nilai untuk Cost.',
      },
      {
        stepNumber: 3,
        title: 'Hitung Skor Akhir (V)',
        description: 'Kalikan setiap elemen ternormalisasi dengan bobot kriteria lalu jumlahkan per alternatif.',
      },
    ],
    howItWorks:
      'Normalisasi memastikan seluruh kriteria berada pada rentang 0 hingga 1 sehingga perkalian dengan bobot W menghasilkan skor preferensi V yang adil dan terurut.',
    realWorldUseCases: [
      'Seleksi penerima beasiswa atau karyawan berprestasi.',
      'Pemilihan vendor pengadaan barang atau lokasi cabang baru.',
      'Rekomendasi perangkat keras atau paket layanan terbaik.',
    ],
    advantages: [
      'Perhitungan transparan, intuitif, dan cepat dihitung.',
      'Menangani kriteria Benefit dan Cost secara langsung.',
    ],
    limitations: [
      'Sensitif terhadap perubahan skala atau penambahan alternatif ekstrem.',
      'Mengasumsikan kriteria saling independen secara linear.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'INPUT Matriks X[m][n], Bobot W[n], Tipe[n]', indent: 0 },
    { lineNumber: 2, code: 'FOR j = 1 TO n DO', indent: 0 },
    { lineNumber: 3, code: '  IF Tipe[j] == BENEFIT THEN R[i][j] = X[i][j] / max(X[*][j])', indent: 1 },
    { lineNumber: 4, code: '  ELSE R[i][j] = min(X[*][j]) / X[i][j]', indent: 1 },
    { lineNumber: 5, code: 'FOR i = 1 TO m DO', indent: 0 },
    { lineNumber: 6, code: '  V[i] = SUM(W[j] * R[i][j])', indent: 1 },
    { lineNumber: 7, code: 'RETURN sortDescending(V)', indent: 0 },
  ],

  quizzes: [
    {
      id: 'saw-q1',
      question: 'Jika kriteria "Harga" bertipe Cost, bagaimana rumus normalisasi SAW untuk alternatif ke-i?',
      options: [
        'X_ij / max(X_j)',
        'min(X_j) / X_ij',
        'X_ij / sqrt(sum(X_j^2))',
        'max(X_j) - X_ij',
      ],
      correctIndex: 1,
      explanation: 'Untuk kriteria Cost (semakin kecil semakin baik), normalisasi SAW menggunakan min(X_j) dibagi X_ij.',
    },
    {
      id: 'saw-q2',
      question: 'Berapa nilai maksimum yang mungkin muncul pada matriks normalisasi R_ij di SAW?',
      options: ['0.5', '1.0', '10.0', 'Tidak terbatas'],
      correctIndex: 1,
      explanation: 'Alternatif terbaik pada suatu kriteria akan bernilai tepat 1.0 setelah normalisasi.',
    },
  ],

  defaultParams: {
    preset: 'laptop',
    weightProfile: 'balanced',
  },

  generateSteps(params) {
    const { criteria, alternatives } = getDataset(params.preset, params.weightProfile);
    const m = alternatives.length;
    const n = criteria.length;
    const steps: SAWStepState[] = [];

    const emptyNorm = Array.from({ length: m }, () => Array(n).fill(0));
    const baseScores = alternatives.map((a, idx) => ({
      id: a.id,
      name: a.name,
      score: 0,
      rank: idx + 1,
    }));

    steps.push({
      stepIndex: 0,
      title: 'Inisialisasi Matriks Keputusan X',
      description: `Memuat ${m} alternatif dan ${n} kriteria (${criteria.map((c) => `${c.id}:${c.type}`).join(', ')}).`,
      highlightedLineNumber: 1,
      criteria,
      alternatives,
      normalizedMatrix: emptyNorm.map((r) => [...r]),
      scores: baseScores,
      activeCriterionIndex: -1,
      phase: 'raw',
      mathCalculations: {
        Jumlah_Alternatif: m,
        Jumlah_Kriteria: n,
        Total_Bobot: criteria.reduce((acc, c) => acc + c.weight, 0).toFixed(2),
      },
    });

    const runningNorm = emptyNorm.map((r) => [...r]);
    for (let j = 0; j < n; j++) {
      const col = alternatives.map((a) => a.values[j]);
      const extremum = criteria[j].type === 'benefit' ? Math.max(...col) : Math.min(...col);

      for (let i = 0; i < m; i++) {
        const val = alternatives[i].values[j];
        runningNorm[i][j] =
          criteria[j].type === 'benefit'
            ? Number((val / extremum).toFixed(3))
            : Number((extremum / val).toFixed(3));
      }

      steps.push({
        stepIndex: steps.length,
        title: `Normalisasi Kriteria ${criteria[j].id} (${criteria[j].name})`,
        description:
          criteria[j].type === 'benefit'
            ? `Tipe Benefit: setiap nilai dibagi nilai maksimum kolom (${extremum}).`
            : `Tipe Cost: nilai minimum kolom (${extremum}) dibagi setiap nilai alternatif.`,
        highlightedLineNumber: criteria[j].type === 'benefit' ? 3 : 4,
        criteria,
        alternatives,
        normalizedMatrix: runningNorm.map((r) => [...r]),
        scores: baseScores,
        activeCriterionIndex: j,
        phase: 'normalize',
        mathCalculations: {
          Kriteria: `${criteria[j].id} (${criteria[j].name})`,
          Tipe: criteria[j].type.toUpperCase(),
          Acuan_Ekstremum: extremum,
          Bobot_W: criteria[j].weight,
        },
      });
    }

    const computedScores = alternatives.map((alt, i) => {
      const total = runningNorm[i].reduce((sum, rVal, j) => sum + rVal * criteria[j].weight, 0);
      return {
        id: alt.id,
        name: alt.name,
        score: Number(total.toFixed(4)),
        rank: 0,
      };
    });

    const sorted = [...computedScores].sort((a, b) => b.score - a.score);
    computedScores.forEach((item) => {
      item.rank = sorted.findIndex((s) => s.id === item.id) + 1;
    });

    steps.push({
      stepIndex: steps.length,
      title: 'Penjumlahan Terbobot & Pemeringkatan Akhir',
      description: `Menghitung skor akhir V_i = Σ(w_j × r_ij). Peringkat 1 diraih oleh ${sorted[0].name} dengan skor ${sorted[0].score}.`,
      highlightedLineNumber: 7,
      criteria,
      alternatives,
      normalizedMatrix: runningNorm.map((r) => [...r]),
      scores: computedScores,
      activeCriterionIndex: -1,
      phase: 'rank',
      isTerminal: true,
      mathCalculations: {
        Peringkat_1: `${sorted[0].name} (${sorted[0].score})`,
        Peringkat_2: `${sorted[1].name} (${sorted[1].score})`,
        Formula: 'V_i = Σ (W_j × R_ij)',
      },
    });

    return steps;
  },
};

