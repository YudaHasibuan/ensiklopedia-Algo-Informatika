import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export type CNNFilterType = 'vertical_edge' | 'horizontal_edge' | 'sharpen';

export interface CNNParams {
  filterType: CNNFilterType;
}

export interface CNNStepState extends BaseStepState {
  inputGrid: number[][];      // 6x6 grayscale pixel values (0..9)
  kernel: number[][];         // 3x3 convolution kernel
  featureMap: (number | null)[][]; // 4x4 output
  pooledMap: (number | null)[][];  // 2x2 output
  kernelPos: { r: number; c: number } | null;
  phase: 'input' | 'conv' | 'relu' | 'pool';
}

const SAMPLE_IMAGE_6X6: number[][] = [
  [1, 1, 8, 8, 1, 1],
  [1, 2, 9, 8, 2, 1],
  [1, 1, 9, 9, 1, 1],
  [2, 2, 8, 8, 2, 2],
  [1, 1, 9, 8, 1, 1],
  [1, 1, 8, 8, 1, 1],
];

const KERNELS: Record<CNNFilterType, number[][]> = {
  vertical_edge: [
    [1, 0, -1],
    [1, 0, -1],
    [1, 0, -1],
  ],
  horizontal_edge: [
    [1, 1, 1],
    [0, 0, 0],
    [-1, -1, -1],
  ],
  sharpen: [
    [0, -1, 0],
    [-1, 5, -1],
    [0, -1, 0],
  ],
};

export const cnnModule: AlgorithmModule<CNNParams, CNNStepState> = {
  id: 'cnn',
  name: 'CNN (Convolutional Neural Network)',
  shortName: 'CNN 2D/3D',
  domain: 'computer-vision',
  difficulty: 'intermediate',
  estimatedTimeMinutes: 22,
  tagline: 'Ekstraksi fitur spasial citra melalui operasi konvolusi kernel, aktivasi ReLU, dan Max Pooling.',

  history: {
    inventors: ['Yann LeCun', 'Kunihiko Fukushima'],
    year: 1989,
    institutionOrContext: 'AT&T Bell Laboratories (LeNet)',
    backgroundContext:
      'Terinspirasi dari Neocognitron karya Fukushima (1980), Yann LeCun mengembangkan arsitektur Convolutional Neural Network (LeNet) pada 1989 yang memanfaatkan bobot bersama (weight sharing) untuk mengenali pola visual secara invarian terhadap pergeseran.',
    originalPaper: {
      title: 'Backpropagation Applied to Handwritten Zip Code Recognition',
      publishedIn: 'Neural Computation (Vol. 1, No. 4)',
      year: 1989,
    },
  },

  description: {
    overview:
      'CNN mengekstrak fitur visual hierarkis dari piksel mentah menggunakan tiga operasi inti: konvolusi (sliding kernel), aktivasi non-linear ReLU, dan downsampling Max Pooling.',
    workflow: [
      {
        stepNumber: 1,
        title: 'Konvolusi Sliding Kernel (3×3)',
        description: 'Geser filter 3×3 di atas citra 6×6 dan hitung dot-product Σ(I ⊙ K) untuk menghasilkan Feature Map 4×4.',
      },
      {
        stepNumber: 2,
        title: 'Aktivasi ReLU (Rectified Linear Unit)',
        description: 'Pangkas nilai negatif menjadi 0 dengan fungsi f(x) = max(0, x) agar fitur tepi menonjol.',
      },
      {
        stepNumber: 3,
        title: 'Max Pooling (2×2)',
        description: 'Ambil nilai maksimum tiap jendela 2×2 untuk meringkas dimensi spasial dari 4×4 menjadi 2×2.',
      },
    ],
    howItWorks:
      'Setiap posisi kernel mendeteksi pola lokal tertentu (seperti garis vertikal, horizontal, atau tekstur tajam) dan merangkumnya menjadi representasi ringkas.',
    realWorldUseCases: [
      'Klasifikasi citra medis (X-ray, MRI) dan pengenalan wajah.',
      'Deteksi rambu lalu lintas pada kendaraan otonom.',
      'Inspeksi cacat produk otomatis di lini manufaktur.',
    ],
    advantages: [
      'Jauh lebih hemat parameter dibanding MLP penuh berkat weight sharing.',
      'Menangkap struktur spasial 2D secara alami (tepi → bentuk → objek).',
    ],
    limitations: [
      'Memerlukan data latih besar atau augmentasi untuk generalisasi optimal.',
      'Kurang invarian terhadap rotasi besar tanpa mekanisme khusus.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'INPUT Image[6][6], Kernel[3][3]', indent: 0 },
    { lineNumber: 2, code: 'FOR r = 0 TO 3, c = 0 TO 3 DO', indent: 0 },
    { lineNumber: 3, code: '  FeatureMap[r][c] = SUM(Image[r+i][c+j] * Kernel[i][j])', indent: 1 },
    { lineNumber: 4, code: 'FeatureMap = max(0, FeatureMap)  // ReLU', indent: 0 },
    { lineNumber: 5, code: 'Pool[pr][pc] = max(FeatureMap[2*pr..2*pr+1][2*pc..2*pc+1])', indent: 0 },
  ],

  quizzes: [
    {
      id: 'cnn-q1',
      question: 'Jika citra berukuran 6×6 dikonvolusi dengan kernel 3×3 (stride 1, tanpa padding), berapa ukuran Feature Map keluarannya?',
      options: ['6×6', '4×4', '3×3', '2×2'],
      correctIndex: 1,
      explanation: 'Rumus ukuran output konvolusi: (N - K) / S + 1 = (6 - 3) / 1 + 1 = 4, sehingga menghasilkan Feature Map 4×4.',
    },
  ],

  defaultParams: {
    filterType: 'vertical_edge',
  },

  generateSteps(params) {
    const kernel = KERNELS[params.filterType];
    const outRows = 4;
    const outCols = 4;
    const steps: CNNStepState[] = [];

    const emptyFeature: (number | null)[][] = Array.from({ length: outRows }, () =>
      Array(outCols).fill(null)
    );
    const emptyPool: (number | null)[][] = Array.from({ length: 2 }, () => Array(2).fill(null));

    steps.push({
      stepIndex: 0,
      title: 'Inisialisasi Matriks Citra (6×6) & Kernel (3×3)',
      description: `Memuat matriks piksel 6×6 dengan filter ${params.filterType.replace('_', ' ')} berukuran 3×3.`,
      highlightedLineNumber: 1,
      inputGrid: SAMPLE_IMAGE_6X6,
      kernel,
      featureMap: emptyFeature.map((r) => [...r]),
      pooledMap: emptyPool.map((r) => [...r]),
      kernelPos: null,
      phase: 'input',
      mathCalculations: {
        Dimensi_Input: '6 × 6',
        Dimensi_Kernel: '3 × 3',
        Dimensi_Output_Conv: '4 × 4',
      },
    });

    const convGrid: (number | null)[][] = emptyFeature.map((r) => [...r]);
    // Key sample convolution positions for crisp step-by-step inspection
    const checkpoints = [
      { r: 0, c: 0 },
      { r: 0, c: 1 },
      { r: 1, c: 1 },
      { r: 2, c: 2 },
    ];

    for (let r = 0; r < outRows; r++) {
      for (let c = 0; c < outCols; c++) {
        let sum = 0;
        for (let kr = 0; kr < 3; kr++) {
          for (let kc = 0; kc < 3; kc++) {
            sum += SAMPLE_IMAGE_6X6[r + kr][c + kc] * kernel[kr][kc];
          }
        }
        convGrid[r][c] = sum;

        if (checkpoints.some((cp) => cp.r === r && cp.c === c)) {
          steps.push({
            stepIndex: steps.length,
            title: `Konvolusi Posisi (${r}, ${c})`,
            description: `Mengalikan blok piksel 3×3 pada (${r}..${r + 2}, ${c}..${c + 2}) dengan kernel dan menjumlahkannya = ${sum}.`,
            highlightedLineNumber: 3,
            inputGrid: SAMPLE_IMAGE_6X6,
            kernel,
            featureMap: convGrid.map((row) => [...row]),
            pooledMap: emptyPool.map((row) => [...row]),
            kernelPos: { r, c },
            phase: 'conv',
            mathCalculations: {
              Posisi_Kernel: `(${r}, ${c})`,
              Dot_Product: sum,
            },
          });
        }
      }
    }

    // ReLU activation across all 4x4
    const reluGrid = convGrid.map((row) => row.map((v) => Math.max(0, v ?? 0)));
    steps.push({
      stepIndex: steps.length,
      title: 'Aktivasi Non-Linear ReLU: max(0, x)',
      description: 'Seluruh nilai negatif pada Feature Map 4×4 dipangkas menjadi 0 untuk mempertahankan sinyal fitur aktif.',
      highlightedLineNumber: 4,
      inputGrid: SAMPLE_IMAGE_6X6,
      kernel,
      featureMap: reluGrid.map((row) => [...row]),
      pooledMap: emptyPool.map((row) => [...row]),
      kernelPos: null,
      phase: 'relu',
      mathCalculations: {
        Aktivasi: 'ReLU(x) = max(0, x)',
        Nilai_Maks_Feature: Math.max(...reluGrid.flat()),
      },
    });

    // 2x2 Max Pooling
    const pooled: number[][] = [
      [
        Math.max(reluGrid[0][0], reluGrid[0][1], reluGrid[1][0], reluGrid[1][1]),
        Math.max(reluGrid[0][2], reluGrid[0][3], reluGrid[1][2], reluGrid[1][3]),
      ],
      [
        Math.max(reluGrid[2][0], reluGrid[2][1], reluGrid[3][0], reluGrid[3][1]),
        Math.max(reluGrid[2][2], reluGrid[2][3], reluGrid[3][2], reluGrid[3][3]),
      ],
    ];

    steps.push({
      stepIndex: steps.length,
      title: 'Max Pooling 2×2 → Peta Fitur Ringkas (2×2)',
      description: 'Mengambil nilai tertinggi di tiap kuadran 2×2 untuk mengurangi dimensi spasial sebesar 75%.',
      highlightedLineNumber: 5,
      inputGrid: SAMPLE_IMAGE_6X6,
      kernel,
      featureMap: reluGrid.map((row) => [...row]),
      pooledMap: pooled,
      kernelPos: null,
      phase: 'pool',
      isTerminal: true,
      mathCalculations: {
        Output_Pooled: `[${pooled[0].join(', ')}] / [${pooled[1].join(', ')}]`,
        Reduksi_Dimensi: '4×4 (16) → 2×2 (4)',
      },
    });

    return steps;
  },
};

