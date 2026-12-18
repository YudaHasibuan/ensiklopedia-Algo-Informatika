import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface ViTParams {
  queryPatchIndex: number; // 0..3
}

export interface ViTPatch {
  id: number;
  label: string;
  row: number;
  col: number;
  intensity: number;
  attentionWeight: number;
}

export interface ViTStepState extends BaseStepState {
  patches: ViTPatch[];
  queryPatchIndex: number;
  attentionMatrix: number[][];
  phase: 'patchify' | 'embed' | 'attention';
}

const PATCH_DATA = [
  { id: 0, label: 'P1 (Langit)', row: 0, col: 0, intensity: 0.35 },
  { id: 1, label: 'P2 (Kepala)', row: 0, col: 1, intensity: 0.92 },
  { id: 2, label: 'P3 (Badan)', row: 1, col: 0, intensity: 0.78 },
  { id: 3, label: 'P4 (Latar)', row: 1, col: 1, intensity: 0.28 },
];

// Realistic pre-softmaxed self-attention weights between 4 patches
const ATTENTION_MATRIX: number[][] = [
  [0.48, 0.14, 0.12, 0.26],
  [0.12, 0.51, 0.29, 0.08],
  [0.10, 0.34, 0.45, 0.11],
  [0.31, 0.11, 0.13, 0.45],
];

export const vitModule: AlgorithmModule<ViTParams, ViTStepState> = {
  id: 'vit',
  name: 'Vision Transformer (ViT — Patch & Self-Attention)',
  shortName: 'Vision Transformer',
  domain: 'computer-vision',
  difficulty: 'advanced',
  estimatedTimeMinutes: 25,
  tagline: 'Memecah citra menjadi patch 3D berurutan dan memodelkan hubungan global via Self-Attention.',

  history: {
    inventors: ['Alexey Dosovitskiy', 'Lucas Beyer', 'Neil Houlsby'],
    year: 2020,
    institutionOrContext: 'Google Research, Brain Team',
    backgroundContext:
      'Pada 2020, Google Research membuktikan bahwa arsitektur Transformer murni dari NLP dapat mengungguli CNN konvensional pada klasifikasi citra berskala besar hanya dengan memecah gambar menjadi urutan patch 16×16.',
    originalPaper: {
      title: 'An Image is Worth 16×16 Words: Transformers for Image Recognition at Scale',
      publishedIn: 'ICLR 2021',
      year: 2020,
    },
  },

  description: {
    overview:
      'Vision Transformer (ViT) tidak menggunakan sliding kernel lokal seperti CNN, melainkan membagi citra menjadi grid patch, menambahkan Positional Embedding, lalu menghitung Self-Attention antar seluruh patch secara paralel.',
    workflow: [
      {
        stepNumber: 1,
        title: 'Patchify (Pembagian Patch Citra)',
        description: 'Pecah citra 2D menjadi N buah patch berukuran seragam (mis. 2×2 patch).',
      },
      {
        stepNumber: 2,
        title: 'Linear Projection + Positional Embedding',
        description: 'Ubah tiap patch menjadi vektor token dan sisipkan informasi posisi spasialnya.',
      },
      {
        stepNumber: 3,
        title: 'Multi-Head Self-Attention',
        description: 'Hitung Softmax(QK^T / √d) untuk menghubungkan setiap patch dengan patch lain di seluruh citra.',
      },
    ],
    howItWorks:
      'Self-Attention memungkinkan patch objek (mis. P2 Kepala) langsung berkomunikasi dengan patch konteks jauh (mis. P3 Badan) dalam satu langkah tanpa menunggu lapisan dalam.',
    realWorldUseCases: [
      'Klasifikasi citra resolusi tinggi dan model fondasi multimodal (CLIP, ViT-L).',
      'Segmentasi semantik global (SegFormer / Mask2Former).',
      'Analisis citra satelit dengan ketergantungan konteks jarak jauh.',
    ],
    advantages: [
      'Medan reseptif global sejak layer pertama.',
      'Skalabilitas sangat baik pada dataset besar.',
    ],
    limitations: [
      'Memerlukan lebih banyak data atau pre-training dibanding CNN pada dataset kecil.',
      'Kompleksitas kuadratik O(N²) terhadap jumlah patch.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'patches = splitImageIntoPatches(Image, P)', indent: 0 },
    { lineNumber: 2, code: 'tokens = LinearProj(patches) + PosEmbedding', indent: 0 },
    { lineNumber: 3, code: 'Q, K, V = tokens * Wq, tokens * Wk, tokens * Wv', indent: 0 },
    { lineNumber: 4, code: 'Attn = Softmax((Q * K^T) / sqrt(d_k))', indent: 0 },
    { lineNumber: 5, code: 'Output = Attn * V', indent: 0 },
  ],

  quizzes: [
    {
      id: 'vit-q1',
      question: 'Mengapa Vision Transformer memerlukan Positional Embedding pada setiap patch token?',
      options: [
        'Karena operasi Self-Attention bersifat permutation-equivariant dan tidak tahu urutan posisi spasial patch',
        'Untuk menggantikan fungsi aktivasi Softmax',
        'Untuk melakukan Max Pooling 2×2',
        'Untuk mengurangi resolusi warna RGB menjadi grayscale',
      ],
      correctIndex: 0,
      explanation: 'Tanpa Positional Embedding, Transformer tidak bisa membedakan letak patch kiri-atas atau kanan-bawah.',
    },
  ],

  defaultParams: {
    queryPatchIndex: 1,
  },

  generateSteps(params): ViTStepState[] {
    const qIdx = params.queryPatchIndex;
    const weights = ATTENTION_MATRIX[qIdx] ?? ATTENTION_MATRIX[0];

    const makePatches = (withAttention: boolean): ViTPatch[] =>
      PATCH_DATA.map((p, idx) => ({
        ...p,
        attentionWeight: withAttention ? weights[idx] : 0.25,
      }));

    return [
      {
        stepIndex: 0,
        title: 'Patchify: Memecah Citra Menjadi 4 Image Patches',
        description: 'Citra dipartisi menjadi 4 blok patch independen sebelum diproyeksikan menjadi token.',
        highlightedLineNumber: 1,
        patches: makePatches(false),
        queryPatchIndex: qIdx,
        attentionMatrix: ATTENTION_MATRIX,
        phase: 'patchify',
        mathCalculations: {
          Jumlah_Patch: 4,
          Query_Aktif: PATCH_DATA[qIdx].label,
        },
      },
      {
        stepIndex: 1,
        title: 'Linear Projection + Positional Embedding',
        description: 'Setiap patch dipetakan ke vektor laten d-dimensi disertai vektor posisi spasial.',
        highlightedLineNumber: 2,
        patches: makePatches(false),
        queryPatchIndex: qIdx,
        attentionMatrix: ATTENTION_MATRIX,
        phase: 'embed',
        mathCalculations: {
          Dimensi_Token: 'd = 768',
          Pos_Embedding: 'Ditambahkan (1..4)',
        },
      },
      {
        stepIndex: 2,
        title: `Self-Attention dari ${PATCH_DATA[qIdx].label}`,
        description: `Menghitung distribusi bobot Softmax(QK^T / √d_k) dari ${PATCH_DATA[qIdx].label} ke seluruh patch lain.`,
        highlightedLineNumber: 4,
        patches: makePatches(true),
        queryPatchIndex: qIdx,
        attentionMatrix: ATTENTION_MATRIX,
        phase: 'attention',
        isTerminal: true,
        mathCalculations: {
          Patch_Query: PATCH_DATA[qIdx].label,
          Atensi_P1: `${(weights[0] * 100).toFixed(0)}%`,
          Atensi_P2: `${(weights[1] * 100).toFixed(0)}%`,
          Atensi_P3: `${(weights[2] * 100).toFixed(0)}%`,
          Atensi_P4: `${(weights[3] * 100).toFixed(0)}%`,
        },
      },
    ];
  },
};

