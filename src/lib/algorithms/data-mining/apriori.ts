import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface AprioriParams {
  minSupport: number;    // 0.3 to 0.7
  minConfidence: number; // 0.5 to 0.9
}

export interface ItemsetEntry {
  items: string[];
  count: number;
  support: number;
  passed: boolean;
}

export interface AssociationRule {
  antecedent: string[];
  consequent: string[];
  support: number;
  confidence: number;
  lift: number;
}

export interface AprioriStepState extends BaseStepState {
  transactions: { id: string; items: string[] }[];
  currentK: number;
  candidates: ItemsetEntry[];
  rules: AssociationRule[];
  phase: 'transactions' | 'itemsets' | 'rules';
}

const SAMPLE_TRANSACTIONS = [
  { id: 'T1', items: ['Roti', 'Susu', 'Mentega'] },
  { id: 'T2', items: ['Roti', 'Kopi'] },
  { id: 'T3', items: ['Roti', 'Susu', 'Kopi', 'Mentega'] },
  { id: 'T4', items: ['Susu', 'Kopi'] },
  { id: 'T5', items: ['Roti', 'Susu', 'Kopi'] },
  { id: 'T6', items: ['Susu', 'Mentega'] },
];

export const aprioriModule: AlgorithmModule<AprioriParams, AprioriStepState> = {
  id: 'apriori',
  name: 'Apriori (Association Rule Mining)',
  shortName: 'Apriori',
  domain: 'data-mining',
  difficulty: 'intermediate',
  estimatedTimeMinutes: 20,
  tagline: 'Menemukan pola kemunculan bersama (frequent itemsets) dan aturan asosiasi pada data transaksi.',

  history: {
    inventors: ['Rakesh Agrawal', 'Ramakrishnan Srikant'],
    year: 1994,
    institutionOrContext: 'IBM Almaden Research Center',
    backgroundContext:
      'Agrawal dan Srikant memperkenalkan Apriori untuk membedah jutaan transaksi ritel (market basket analysis) secara efisien menggunakan prinsip anti-monoton: jika suatu himpunan item jarang muncul, maka superset-nya pasti juga jarang muncul.',
    originalPaper: {
      title: 'Fast Algorithms for Mining Association Rules',
      publishedIn: 'Proceedings of the 20th VLDB Conference',
      year: 1994,
    },
  },

  description: {
    overview:
      'Apriori bekerja secara iteratif dari 1-itemset ke k-itemset, memangkas kandidat di bawah min_support, lalu membentuk aturan asosiasi X ⇒ Y yang memenuhi min_confidence.',
    workflow: [
      {
        stepNumber: 1,
        title: 'Hitung Frequent 1-Itemsets (L1)',
        description: 'Pindai transaksi dan saring item yang memenuhi ambang min_support.',
      },
      {
        stepNumber: 2,
        title: 'Bentuk & Pangkas Kandidat (Ck → Lk)',
        description: 'Gabungkan itemset berukuran k-1 menjadi k, hitung Support, lalu pangkas yang di bawah ambang.',
      },
      {
        stepNumber: 3,
        title: 'Ekstrak Aturan Asosiasi (X ⇒ Y)',
        description: 'Hitung Confidence dan Lift Ratio untuk menghasilkan rekomendasi yang valid.',
      },
    ],
    howItWorks:
      'Support mengukur seberapa sering kombinasi muncul di seluruh transaksi, Confidence mengukur kepastian Y muncul ketika X dibeli, dan Lift > 1 menandakan korelasi positif.',
    realWorldUseCases: [
      'Market basket analysis & penataan rak supermarket.',
      'Sistem rekomendasi "Sering dibeli bersama" di e-commerce.',
      'Analisis gejala medis atau pola log klik web.',
    ],
    advantages: [
      'Prinsip pemangkasan anti-monoton mengurangi ruang pencarian kandidat.',
      'Aturan X ⇒ Y sangat mudah dipahami oleh tim bisnis.',
    ],
    limitations: [
      'Memerlukan pemindaian database berulang untuk setiap iterasi k.',
      'Bisa lambat jika min_support sangat rendah pada dataset besar.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'L1 = {item | support(item) >= minSupport}', indent: 0 },
    { lineNumber: 2, code: 'FOR (k = 2; L[k-1] != EMPTY; k++) DO', indent: 0 },
    { lineNumber: 3, code: '  Ck = aprioriGen(L[k-1])', indent: 1 },
    { lineNumber: 4, code: '  Lk = {c in Ck | support(c) >= minSupport}', indent: 1 },
    { lineNumber: 5, code: 'FOR each itemset in L2+ DO', indent: 0 },
    { lineNumber: 6, code: '  IF confidence(X -> Y) >= minConfidence THEN emit(X -> Y)', indent: 1 },
  ],

  quizzes: [
    {
      id: 'apriori-q1',
      question: 'Apa arti nilai Lift Ratio > 1 pada aturan asosiasi X ⇒ Y?',
      options: [
        'X dan Y tidak saling berhubungan',
        'Kemunculan X meningkatkan peluang kemunculan Y (korelasi positif)',
        'Aturan harus dibuang',
        'Support lebih besar daripada Confidence',
      ],
      correctIndex: 1,
      explanation: 'Lift > 1 menunjukkan bahwa X dan Y muncul bersama lebih sering daripada jika keduanya independen secara acak.',
    },
  ],

  defaultParams: {
    minSupport: 0.5,
    minConfidence: 0.65,
  },

  generateSteps(params) {
    const N = SAMPLE_TRANSACTIONS.length;
    const steps: AprioriStepState[] = [];

    const countSupport = (items: string[]) =>
      SAMPLE_TRANSACTIONS.filter((t) => items.every((it) => t.items.includes(it))).length;

    steps.push({
      stepIndex: 0,
      title: 'Memuat Dataset Transaksi (Market Basket)',
      description: `Terdapat ${N} transaksi dengan ambang min_support = ${(params.minSupport * 100).toFixed(0)}% dan min_confidence = ${(params.minConfidence * 100).toFixed(0)}%.`,
      highlightedLineNumber: 1,
      transactions: SAMPLE_TRANSACTIONS,
      currentK: 0,
      candidates: [],
      rules: [],
      phase: 'transactions',
      mathCalculations: {
        Total_Transaksi: N,
        Min_Support: `${(params.minSupport * 100).toFixed(0)}%`,
        Min_Confidence: `${(params.minConfidence * 100).toFixed(0)}%`,
      },
    });

    const uniqueItems = Array.from(new Set(SAMPLE_TRANSACTIONS.flatMap((t) => t.items)));
    const c1: ItemsetEntry[] = uniqueItems.map((it) => {
      const count = countSupport([it]);
      const support = Number((count / N).toFixed(3));
      return { items: [it], count, support, passed: support >= params.minSupport };
    });

    steps.push({
      stepIndex: 1,
      title: 'Iterasi k=1: Evaluasi 1-Itemset (C1 → L1)',
      description: `Menghitung support tiap item tunggal. Item yang lolos L1: ${c1.filter((c) => c.passed).map((c) => c.items[0]).join(', ') || 'Tidak ada'}.`,
      highlightedLineNumber: 1,
      transactions: SAMPLE_TRANSACTIONS,
      currentK: 1,
      candidates: c1,
      rules: [],
      phase: 'itemsets',
      mathCalculations: {
        Kandidat_C1: c1.length,
        Lolos_L1: c1.filter((c) => c.passed).length,
      },
    });

    const l1Items = c1.filter((c) => c.passed).map((c) => c.items[0]);
    const c2: ItemsetEntry[] = [];
    for (let i = 0; i < l1Items.length; i++) {
      for (let j = i + 1; j < l1Items.length; j++) {
        const pair = [l1Items[i], l1Items[j]];
        const count = countSupport(pair);
        const support = Number((count / N).toFixed(3));
        c2.push({ items: pair, count, support, passed: support >= params.minSupport });
      }
    }

    steps.push({
      stepIndex: 2,
      title: 'Iterasi k=2: Pembentukan & Pemangkasan Pasangan (C2 → L2)',
      description: `Menggabungkan L1 menjadi ${c2.length} pasangan kandidat, lalu menyaring pasangan yang memenuhi min_support.`,
      highlightedLineNumber: 4,
      transactions: SAMPLE_TRANSACTIONS,
      currentK: 2,
      candidates: c2,
      rules: [],
      phase: 'itemsets',
      mathCalculations: {
        Kandidat_C2: c2.length,
        Lolos_L2: c2.filter((c) => c.passed).length,
      },
    });

    const l2 = c2.filter((c) => c.passed);
    const rules: AssociationRule[] = [];
    for (const pair of l2) {
      const [a, b] = pair.items;
      const supA = countSupport([a]) / N;
      const supB = countSupport([b]) / N;
      const confAB = pair.support / supA;
      const confBA = pair.support / supB;

      if (confAB >= params.minConfidence) {
        rules.push({
          antecedent: [a],
          consequent: [b],
          support: pair.support,
          confidence: Number(confAB.toFixed(3)),
          lift: Number((confAB / supB).toFixed(2)),
        });
      }
      if (confBA >= params.minConfidence) {
        rules.push({
          antecedent: [b],
          consequent: [a],
          support: pair.support,
          confidence: Number(confBA.toFixed(3)),
          lift: Number((confBA / supA).toFixed(2)),
        });
      }
    }

    steps.push({
      stepIndex: 3,
      title: 'Ekstraksi Aturan Asosiasi (X ⇒ Y)',
      description: `Dihasilkan ${rules.length} aturan asosiasi valid yang memenuhi min_confidence >= ${(params.minConfidence * 100).toFixed(0)}%.`,
      highlightedLineNumber: 6,
      transactions: SAMPLE_TRANSACTIONS,
      currentK: 2,
      candidates: c2,
      rules,
      phase: 'rules',
      isTerminal: true,
      mathCalculations: {
        Aturan_Terbentuk: rules.length,
        Lift_Tertinggi: rules.length > 0 ? Math.max(...rules.map((r) => r.lift)) : 0,
      },
    });

    return steps;
  },
};

