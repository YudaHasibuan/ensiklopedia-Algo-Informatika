import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface TOPSISParams {
  preset: 'vendor' | 'beasiswa';
}

export interface TOPSISAlternativeResult {
  id: string;
  name: string;
  dPlus: number;
  dMinus: number;
  preference: number;
  rank: number;
}

export interface TOPSISStepState extends BaseStepState {
  criteria: { id: string; name: string; type: 'benefit' | 'cost'; weight: number }[];
  alternatives: { id: string; name: string; values: number[] }[];
  weightedMatrix: number[][];
  idealPlus: number[];
  idealMinus: number[];
  results: TOPSISAlternativeResult[];
  phase: 'raw' | 'euclidean' | 'ideal' | 'distance' | 'rank';
}

function getTOPSISData(preset: 'vendor' | 'beasiswa') {
  if (preset === 'beasiswa') {
    return {
      criteria: [
        { id: 'C1', name: 'IPK', type: 'benefit' as const, weight: 0.35 },
        { id: 'C2', name: 'Prestasi', type: 'benefit' as const, weight: 0.25 },
        { id: 'C3', name: 'Penghasilan Ortu', type: 'cost' as const, weight: 0.25 },
        { id: 'C4', name: 'Tanggungan', type: 'benefit' as const, weight: 0.15 },
      ],
      alternatives: [
        { id: 'A1', name: 'Nadia Putri', values: [3.85, 85, 4.5, 3] },
        { id: 'A2', name: 'Fajar Nugroho', values: [3.62, 92, 2.8, 4] },
        { id: 'A3', name: 'Gilang Mahendra', values: [3.91, 78, 6.2, 2] },
        { id: 'A4', name: 'Tari Lestari', values: [3.75, 88, 3.2, 5] },
      ],
    };
  }
  return {
    criteria: [
      { id: 'C1', name: 'Biaya (Juta)', type: 'cost' as const, weight: 0.3 },
      { id: 'C2', name: 'Uptime (%)', type: 'benefit' as const, weight: 0.35 },
      { id: 'C3', name: 'Latensi (ms)', type: 'cost' as const, weight: 0.2 },
      { id: 'C4', name: 'Dukungan SLA', type: 'benefit' as const, weight: 0.15 },
    ],
    alternatives: [
      { id: 'A1', name: 'CloudNode A', values: [12, 99.5, 24, 85] },
      { id: 'A2', name: 'InfraCore B', values: [15, 99.9, 14, 92] },
      { id: 'A3', name: 'SkyHost C', values: [9, 98.4, 38, 76] },
      { id: 'A4', name: 'VeloServer D', values: [14, 99.7, 18, 90] },
    ],
  };
}

export const topsisModule: AlgorithmModule<TOPSISParams, TOPSISStepState> = {
  id: 'topsis',
  name: 'TOPSIS (Order of Preference)',
  shortName: 'TOPSIS',
  domain: 'spk',
  difficulty: 'intermediate',
  estimatedTimeMinutes: 20,
  tagline: 'Pemeringkatan keputusan berbasis jarak Euclidean terdekat ke solusi ideal positif dan terjauh dari solusi ideal negatif.',

  history: {
    inventors: ['Ching-Lai Hwang', 'Kwangsun Yoon'],
    year: 1981,
    institutionOrContext: 'Kansas State University',
    backgroundContext:
      'Hwang dan Yoon merancang TOPSIS pada 1981 untuk mengatasi keterbatasan metode penjumlahan linear sederhana: alternatif terbaik tidak hanya harus dekat dengan kondisi ideal terbaik (A+), tetapi juga harus sejauh mungkin dari kondisi terburuk (A-).',
    originalPaper: {
      title: 'Multiple Attribute Decision Making: Methods and Applications',
      publishedIn: 'Springer-Verlag Lecture Notes in Economics and Mathematical Systems',
      year: 1981,
    },
  },

  description: {
    overview:
      'TOPSIS menormalisasi matriks dengan norma Euclidean, mengalikan dengan bobot kriteria, menentukan titik ideal positif A+ dan negatif A-, lalu menghitung kedekatan relatif V_i.',
    workflow: [
      {
        stepNumber: 1,
        title: 'Normalisasi Euclidean & Terbobot (Y)',
        description: 'Bagi setiap nilai dengan akar jumlah kuadrat kolom, lalu kalikan dengan bobot W.',
      },
      {
        stepNumber: 2,
        title: 'Tentukan Solusi Ideal (A+ & A-)',
        description: 'Ambil nilai terbaik per kolom untuk A+ dan terburuk untuk A- sesuai tipe Benefit/Cost.',
      },
      {
        stepNumber: 3,
        title: 'Hitung Jarak (D+, D-) & Preferensi V',
        description: 'Hitung jarak Euclidean ke A+ dan A-, lalu V_i = D- / (D+ + D-).',
      },
    ],
    howItWorks:
      'Semakin kecil D+ dan semakin besar D-, maka nilai preferensi V_i mendekati 1 sehingga alternatif tersebut menempati peringkat teratas.',
    realWorldUseCases: [
      'Pemilihan vendor cloud, pemasok logistik, dan mitra strategis.',
      'Evaluasi kelayakan kredit atau seleksi penerima beasiswa.',
      'Pemilihan lokasi fasilitas industri dengan banyak trade-off.',
    ],
    advantages: [
      'Mempertimbangkan jarak terhadap kondisi terbaik sekaligus terburuk.',
      'Skor preferensi V_i selalu terikat rapi di rentang [0, 1].',
    ],
    limitations: [
      'Jarak Euclidean tidak memperhitungkan korelasi antar kriteria.',
      'Dapat mengalami rank reversal jika alternatif baru ditambahkan.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'R[i][j] = X[i][j] / sqrt(SUM(X[k][j]^2))', indent: 0 },
    { lineNumber: 2, code: 'Y[i][j] = W[j] * R[i][j]', indent: 0 },
    { lineNumber: 3, code: 'A+ = bestPerColumn(Y),  A- = worstPerColumn(Y)', indent: 0 },
    { lineNumber: 4, code: 'D+[i] = sqrt(SUM((Y[i][j] - A+[j])^2))', indent: 0 },
    { lineNumber: 5, code: 'D-[i] = sqrt(SUM((Y[i][j] - A-[j])^2))', indent: 0 },
    { lineNumber: 6, code: 'V[i] = D-[i] / (D+[i] + D-[i])', indent: 0 },
  ],

  quizzes: [
    {
      id: 'topsis-q1',
      question: 'Apa arti nilai preferensi V_i yang semakin mendekati 1 pada metode TOPSIS?',
      options: [
        'Alternatif sangat dekat dengan solusi ideal negatif A-',
        'Alternatif sangat dekat dengan A+ dan jauh dari A-',
        'Bobot kriteria tidak berpengaruh',
        'Kriteria bertipe Cost lebih dominan',
      ],
      correctIndex: 1,
      explanation: 'Karena V_i = D- / (D+ + D-), nilai mendekati 1 berarti D+ sangat kecil (dekat A+) dan D- besar (jauh dari A-).',
    },
  ],

  defaultParams: {
    preset: 'vendor',
  },

  generateSteps(params) {
    const { criteria, alternatives } = getTOPSISData(params.preset);
    const m = alternatives.length;
    const n = criteria.length;
    const steps: TOPSISStepState[] = [];

    const emptyMatrix = Array.from({ length: m }, () => Array(n).fill(0));
    const emptyResults: TOPSISAlternativeResult[] = alternatives.map((a, idx) => ({
      id: a.id,
      name: a.name,
      dPlus: 0,
      dMinus: 0,
      preference: 0,
      rank: idx + 1,
    }));

    steps.push({
      stepIndex: 0,
      title: 'Matriks Keputusan Awal (X)',
      description: `Memuat ${m} alternatif dan ${n} kriteria untuk dievaluasi dengan jarak ideal TOPSIS.`,
      highlightedLineNumber: 1,
      criteria,
      alternatives,
      weightedMatrix: emptyMatrix,
      idealPlus: Array(n).fill(0),
      idealMinus: Array(n).fill(0),
      results: emptyResults,
      phase: 'raw',
      mathCalculations: {
        Metode_Normalisasi: 'Euclidean Norm',
        Jumlah_Alternatif: m,
        Jumlah_Kriteria: n,
      },
    });

    const weightedMatrix: number[][] = Array.from({ length: m }, () => Array(n).fill(0));
    for (let j = 0; j < n; j++) {
      const denom = Math.sqrt(alternatives.reduce((s, a) => s + a.values[j] * a.values[j], 0));
      for (let i = 0; i < m; i++) {
        weightedMatrix[i][j] = Number(((alternatives[i].values[j] / denom) * criteria[j].weight).toFixed(4));
      }
    }

    steps.push({
      stepIndex: 1,
      title: 'Normalisasi Euclidean & Matriks Terbobot (Y)',
      description: 'Setiap nilai dibagi akar jumlah kuadrat kolomnya lalu dikalikan bobot kriteria.',
      highlightedLineNumber: 2,
      criteria,
      alternatives,
      weightedMatrix: weightedMatrix.map((r) => [...r]),
      idealPlus: Array(n).fill(0),
      idealMinus: Array(n).fill(0),
      results: emptyResults,
      phase: 'euclidean',
      mathCalculations: {
        Formula_R: 'X_ij / √(Σ X_kj²)',
        Formula_Y: 'W_j × R_ij',
      },
    });

    const idealPlus: number[] = [];
    const idealMinus: number[] = [];
    for (let j = 0; j < n; j++) {
      const col = weightedMatrix.map((r) => r[j]);
      if (criteria[j].type === 'benefit') {
        idealPlus.push(Math.max(...col));
        idealMinus.push(Math.min(...col));
      } else {
        idealPlus.push(Math.min(...col));
        idealMinus.push(Math.max(...col));
      }
    }

    steps.push({
      stepIndex: 2,
      title: 'Penentuan Solusi Ideal Positif (A+) & Negatif (A-)',
      description: 'A+ mengambil nilai terbaik di setiap kolom, sedangkan A- mengambil nilai terburuk.',
      highlightedLineNumber: 3,
      criteria,
      alternatives,
      weightedMatrix: weightedMatrix.map((r) => [...r]),
      idealPlus,
      idealMinus,
      results: emptyResults,
      phase: 'ideal',
      mathCalculations: {
        'A+': idealPlus.map((v) => v.toFixed(3)).join(', '),
        'A-': idealMinus.map((v) => v.toFixed(3)).join(', '),
      },
    });

    const computed: TOPSISAlternativeResult[] = alternatives.map((alt, i) => {
      const dPlus = Math.sqrt(
        weightedMatrix[i].reduce((sum, y, j) => sum + Math.pow(y - idealPlus[j], 2), 0)
      );
      const dMinus = Math.sqrt(
        weightedMatrix[i].reduce((sum, y, j) => sum + Math.pow(y - idealMinus[j], 2), 0)
      );
      const pref = dPlus + dMinus === 0 ? 0 : dMinus / (dPlus + dMinus);
      return {
        id: alt.id,
        name: alt.name,
        dPlus: Number(dPlus.toFixed(4)),
        dMinus: Number(dMinus.toFixed(4)),
        preference: Number(pref.toFixed(4)),
        rank: 0,
      };
    });

    const sorted = [...computed].sort((a, b) => b.preference - a.preference);
    computed.forEach((c) => {
      c.rank = sorted.findIndex((s) => s.id === c.id) + 1;
    });

    steps.push({
      stepIndex: 3,
      title: 'Jarak Euclidean & Kedekatan Relatif (V_i)',
      description: `Menghitung D+, D-, dan V_i = D- / (D+ + D-). Alternatif terbaik adalah ${sorted[0].name} (V = ${sorted[0].preference}).`,
      highlightedLineNumber: 6,
      criteria,
      alternatives,
      weightedMatrix: weightedMatrix.map((r) => [...r]),
      idealPlus,
      idealMinus,
      results: computed,
      phase: 'rank',
      isTerminal: true,
      mathCalculations: {
        Terbaik: `${sorted[0].name} (V = ${sorted[0].preference})`,
        D_Plus_Terbaik: sorted[0].dPlus,
        D_Minus_Terbaik: sorted[0].dMinus,
      },
    });

    return steps;
  },
};

