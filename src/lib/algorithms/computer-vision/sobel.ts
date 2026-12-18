import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface SobelParams {
  edgeThreshold: number; // 4, 8, 12
}

export interface SobelStepState extends BaseStepState {
  image: number[][];     // 6x6
  gxMap: (number | null)[][];
  gyMap: (number | null)[][];
  magnitudeMap: (number | null)[][];
  angleMap: (number | null)[][];
  activePos: { r: number; c: number } | null;
  edgeThreshold: number;
  phase: 'input' | 'gradients' | 'magnitude' | 'threshold';
}

const SOBEL_INPUT: number[][] = [
  [1, 1, 2, 8, 8, 8],
  [1, 1, 2, 8, 9, 8],
  [1, 2, 2, 8, 8, 9],
  [1, 1, 2, 8, 8, 8],
  [2, 2, 2, 2, 2, 2],
  [1, 1, 1, 1, 1, 1],
];

const GX_KERNEL = [
  [-1, 0, 1],
  [-2, 0, 2],
  [-1, 0, 1],
];

const GY_KERNEL = [
  [-1, -2, -1],
  [0, 0, 0],
  [1, 2, 1],
];

export const sobelModule: AlgorithmModule<SobelParams, SobelStepState> = {
  id: 'sobel-edge',
  name: 'Sobel Edge Detection',
  shortName: 'Sobel Edge',
  domain: 'computer-vision',
  difficulty: 'beginner',
  estimatedTimeMinutes: 15,
  tagline: 'Deteksi tepi klasik berbasis gradien intensitas horizontal (Gx), vertikal (Gy), dan magnitudo tepi.',

  history: {
    inventors: ['Irwin Sobel', 'Gary Feldman'],
    year: 1968,
    institutionOrContext: 'Stanford Artificial Intelligence Laboratory (SAIL)',
    backgroundContext:
      'Irwin Sobel dan Gary Feldman memperkenalkan operator Sobel pada tahun 1968 sebagai filter gradien diskrit 3×3 yang memberi bobot ekstra pada piksel tengah untuk mengurangi sensitivitas terhadap noise.',
    originalPaper: {
      title: 'A 3×3 Isotropic Gradient Operator for Image Processing',
      publishedIn: 'Stanford Artificial Intelligence Project (SAIL)',
      year: 1968,
    },
  },

  description: {
    overview:
      'Operator Sobel menghitung turunan spasial citra pada sumbu X (Gx) dan sumbu Y (Gy), menggabungkannya menjadi magnitudo G = √(Gx² + Gy²), lalu menyaring tepi kuat di atas ambang threshold.',
    workflow: [
      {
        stepNumber: 1,
        title: 'Hitung Gradien Gx & Gy',
        description: 'Konvolusikan citra dengan kernel Sobel X (tepi vertikal) dan kernel Sobel Y (tepi horizontal).',
      },
      {
        stepNumber: 2,
        title: 'Hitung Magnitudo & Sudut Arah (G, θ)',
        description: 'Gabungkan menjadi G = √(Gx² + Gy²) dan arah orientasi tepi θ = atan2(Gy, Gx).',
      },
      {
        stepNumber: 3,
        title: 'Thresholding Peta Tepi',
        description: 'Tandai piksel dengan G ≥ threshold sebagai kontur tepi objek yang valid.',
      },
    ],
    howItWorks:
      'Perubahan tajam antar piksel bersebelahan menghasilkan nilai |Gx| atau |Gy| tinggi, yang terlihat sebagai puncak menara 3D pada peta magnitudo.',
    realWorldUseCases: [
      'Deteksi marka jalan (lane detection) pada sistem bantuan mengemudi.',
      'Pra-pemrosesan OCR dan segmentasi kontur dokumen.',
      'Ekstraksi bentuk objek sebelum pencocokan fitur.',
    ],
    advantages: [
      'Cepat, deterministik, dan sangat mudah diimplementasikan.',
      'Memberikan informasi kekuatan sekaligus arah sudut tepi.',
    ],
    limitations: [
      'Menghasilkan garis tepi yang relatif tebal sebelum tahap Non-Maximum Suppression (Canny).',
      'Masih terpengaruh noise tajam tanpa Gaussian blur awal.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'Gx = conv(Image, SobelX);  Gy = conv(Image, SobelY)', indent: 0 },
    { lineNumber: 2, code: 'G[r][c] = sqrt(Gx[r][c]^2 + Gy[r][c]^2)', indent: 0 },
    { lineNumber: 3, code: 'theta[r][c] = atan2(Gy[r][c], Gx[r][c])', indent: 0 },
    { lineNumber: 4, code: 'EdgeMap[r][c] = (G[r][c] >= threshold) ? G[r][c] : 0', indent: 0 },
  ],

  quizzes: [
    {
      id: 'sobel-q1',
      question: 'Bagaimana rumus magnitudo gradien tepi G pada operator Sobel?',
      options: [
        'Gx + Gy',
        'sqrt(Gx^2 + Gy^2)',
        'Gx * Gy',
        'max(Gx, Gy) / 2',
      ],
      correctIndex: 1,
      explanation: 'Magnitudo tepi merupakan norma Euclidean dari vektor gradien (Gx, Gy), yaitu √(Gx² + Gy²).',
    },
  ],

  defaultParams: {
    edgeThreshold: 8,
  },

  generateSteps(params): SobelStepState[] {
    const empty4x4 = () => Array.from({ length: 4 }, () => Array<number | null>(4).fill(null));
    const gx = empty4x4();
    const gy = empty4x4();
    const mag = empty4x4();
    const ang = empty4x4();

    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        let sx = 0;
        let sy = 0;
        for (let kr = 0; kr < 3; kr++) {
          for (let kc = 0; kc < 3; kc++) {
            const p = SOBEL_INPUT[r + kr][c + kc];
            sx += p * GX_KERNEL[kr][kc];
            sy += p * GY_KERNEL[kr][kc];
          }
        }
        gx[r][c] = sx;
        gy[r][c] = sy;
        mag[r][c] = Number(Math.hypot(sx, sy).toFixed(1));
        ang[r][c] = Math.round((Math.atan2(sy, sx) * 180) / Math.PI);
      }
    }

    const threshMag = mag.map((row) =>
      row.map((v) => (v !== null && v >= params.edgeThreshold ? v : 0))
    );

    return [
      {
        stepIndex: 0,
        title: 'Memuat Citra Piksel 6×6',
        description: 'Citra menunjukkan transisi intensitas tajam di kolom tengah dan baris bawah.',
        highlightedLineNumber: 1,
        image: SOBEL_INPUT,
        gxMap: empty4x4(),
        gyMap: empty4x4(),
        magnitudeMap: empty4x4(),
        angleMap: empty4x4(),
        activePos: null,
        edgeThreshold: params.edgeThreshold,
        phase: 'input',
        mathCalculations: {
          Dimensi: '6 × 6',
          Threshold_Tepi: params.edgeThreshold,
        },
      },
      {
        stepIndex: 1,
        title: 'Konvolusi Gradien Horizontal (Gx) & Vertikal (Gy)',
        description: 'Menghitung perubahan intensitas horizontal dan vertikal pada jendela 3×3.',
        highlightedLineNumber: 1,
        image: SOBEL_INPUT,
        gxMap: gx,
        gyMap: gy,
        magnitudeMap: empty4x4(),
        angleMap: empty4x4(),
        activePos: { r: 1, c: 1 },
        edgeThreshold: params.edgeThreshold,
        phase: 'gradients',
        mathCalculations: {
          'Gx(1,1)': gx[1][1] ?? 0,
          'Gy(1,1)': gy[1][1] ?? 0,
        },
      },
      {
        stepIndex: 2,
        title: 'Kalkulasi Magnitudo G = √(Gx² + Gy²) & Sudut θ',
        description: 'Menggabungkan Gx dan Gy menjadi kekuatan tepi total pada peta 4×4.',
        highlightedLineNumber: 2,
        image: SOBEL_INPUT,
        gxMap: gx,
        gyMap: gy,
        magnitudeMap: mag,
        angleMap: ang,
        activePos: { r: 1, c: 1 },
        edgeThreshold: params.edgeThreshold,
        phase: 'magnitude',
        mathCalculations: {
          'G(1,1)': mag[1][1] ?? 0,
          'Sudut_θ(1,1)': `${ang[1][1] ?? 0}°`,
        },
      },
      {
        stepIndex: 3,
        title: `Thresholding Peta Tepi (G ≥ ${params.edgeThreshold})`,
        description: 'Mempertahankan piksel dengan magnitudo di atas ambang sebagai kontur tepi akhir.',
        highlightedLineNumber: 4,
        image: SOBEL_INPUT,
        gxMap: gx,
        gyMap: gy,
        magnitudeMap: threshMag,
        angleMap: ang,
        activePos: null,
        edgeThreshold: params.edgeThreshold,
        phase: 'threshold',
        isTerminal: true,
        mathCalculations: {
          Piksel_Tepi_Aktif: threshMag.flat().filter((v) => (v ?? 0) > 0).length,
          Magnitudo_Maks: Math.max(...threshMag.flat().map((v) => v ?? 0)),
        },
      },
    ];
  },
};

