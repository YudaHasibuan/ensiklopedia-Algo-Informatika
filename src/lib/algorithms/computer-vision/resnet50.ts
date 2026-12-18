import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface ResNet50Params {
  useResidual: boolean;
  stage: 'stage2' | 'stage4';
}

export interface ResNetLayerInfo {
  id: string;
  name: string;
  kernel: string;
  channels: number;
  paramsCount: number;
  activationNorm: number;
  gradientNorm: number;
  isActive: boolean;
}

export interface ResNet50StepState extends BaseStepState {
  layers: ResNetLayerInfo[];
  useResidual: boolean;
  inputX: number;
  residualFx: number;
  outputHx: number;
  gradientRetentionPct: number;
  phase: 'input' | 'bottleneck' | 'shortcut' | 'backprop';
}

export const resnet50Module: AlgorithmModule<ResNet50Params, ResNet50StepState> = {
  id: 'resnet-50',
  name: 'ResNet-50 (Residual Network)',
  shortName: 'ResNet-50',
  domain: 'computer-vision',
  difficulty: 'advanced',
  estimatedTimeMinutes: 25,
  tagline: 'Arsitektur deep learning 50-layer dengan Bottleneck Block dan Skip Connection untuk mencegah vanishing gradient.',

  history: {
    inventors: ['Kaiming He', 'Xiangyu Zhang', 'Shaoqing Ren', 'Jian Sun'],
    year: 2015,
    institutionOrContext: 'Microsoft Research Asia',
    backgroundContext:
      'Sebelum 2015, menambah kedalaman jaringan saraf di atas 20 layer justru menurunkan akurasi akibat degradasi gradien. Kaiming He dkk. memecahkan rekor ImageNet 2015 dengan memperkenalkan Residual Learning: H(x) = F(x) + x.',
    originalPaper: {
      title: 'Deep Residual Learning for Image Recognition',
      publishedIn: 'IEEE Conference on Computer Vision and Pattern Recognition (CVPR)',
      year: 2016,
    },
  },

  description: {
    overview:
      'ResNet-50 menyusun 16 blok Bottleneck (total 50 layer berbobot). Setiap blok Bottleneck mengompresi channel dengan konvolusi 1×1, memproses fitur spasial 3×3, mengembalikan dimensi dengan 1×1, lalu menjumlahkan input asli x melalui Skip Connection.',
    workflow: [
      {
        stepNumber: 1,
        title: '1×1 Conv Reduce (Kompresi Channel)',
        description: 'Menurunkan jumlah channel (mis. 256 → 64) agar konvolusi 3×3 berikutnya jauh lebih ringan.',
      },
      {
        stepNumber: 2,
        title: '3×3 Spatial Conv & 1×1 Expand',
        description: 'Mengekstrak pola spasial pada dimensi ringkas lalu mengembalikan channel ke dimensi semula (64 → 256).',
      },
      {
        stepNumber: 3,
        title: 'Identity Skip Connection (+x) & Backprop',
        description: 'Menjumlahkan H(x) = F(x) + x sehingga gradien dapat mengalir langsung tanpa melemah.',
      },
    ],
    howItWorks:
      'Pada saat backpropagation, turunan ∂H/∂x = ∂F/∂x + 1 memiliki suku konstan +1 yang menjamin sinyal gradien tetap hidup menembus puluhan layer.',
    realWorldUseCases: [
      'Backbone klasifikasi citra skala besar (ImageNet 1000 kelas).',
      'Feature extractor untuk deteksi objek (Faster R-CNN / Mask R-CNN).',
      'Transfer learning pada diagnosis radiologi dan citra satelit.',
    ],
    advantages: [
      'Menghilangkan masalah vanishing/degradation gradient pada jaringan sangat dalam.',
      'Desain Bottleneck 1×1→3×3→1×1 memangkas FLOPs secara drastis.',
    ],
    limitations: [
      'Ukuran model (~25.6M parameter) masih lebih berat dibanding arsitektur mobile seperti MobileNet.',
      'Memerlukan memori aktivasi cukup besar saat pelatihan batch tinggi.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'identity = x', indent: 0 },
    { lineNumber: 2, code: 'out = ReLU(BN(Conv1x1_reduce(x)))    // C -> C/4', indent: 0 },
    { lineNumber: 3, code: 'out = ReLU(BN(Conv3x3_spatial(out))) // C/4 -> C/4', indent: 0 },
    { lineNumber: 4, code: 'out = BN(Conv1x1_expand(out))        // C/4 -> C', indent: 0 },
    { lineNumber: 5, code: 'IF useResidual THEN out = out + identity', indent: 0 },
    { lineNumber: 6, code: 'RETURN ReLU(out)', indent: 0 },
  ],

  quizzes: [
    {
      id: 'resnet-q1',
      question: 'Mengapa ResNet-50 menggunakan konvolusi 1×1 sebelum dan sesudah konvolusi 3×3 di dalam Bottleneck Block?',
      options: [
        'Untuk memperbesar ukuran resolusi piksel gambar',
        'Untuk mengompresi lalu mengembalikan dimensi channel sehingga komputasi 3×3 jauh lebih efisien',
        'Untuk menggantikan fungsi aktivasi ReLU',
        'Untuk menghapus bobot bias di seluruh layer',
      ],
      correctIndex: 1,
      explanation: 'Konvolusi 1×1 mengurangi jumlah channel (bottleneck) sebelum operasi 3×3 yang mahal, lalu memulihkannya kembali.',
    },
  ],

  defaultParams: {
    useResidual: true,
    stage: 'stage2',
  },

  generateSteps(params): ResNet50StepState[] {
    const { useResidual, stage } = params;
    const baseChannels = stage === 'stage4' ? 1024 : 256;
    const midChannels = baseChannels / 4;

    const p1 = baseChannels * midChannels;
    const p2 = 9 * midChannels * midChannels;
    const p3 = midChannels * baseChannels;

    const makeLayers = (activeIdx: number, backpropMode = false): ResNetLayerInfo[] => [
      {
        id: 'conv1',
        name: '1×1 Reduce',
        kernel: '1×1',
        channels: midChannels,
        paramsCount: p1,
        activationNorm: 1.0,
        gradientNorm: backpropMode ? (useResidual ? 0.92 : 0.28) : 1.0,
        isActive: activeIdx === 0,
      },
      {
        id: 'conv2',
        name: '3×3 Spatial',
        kernel: '3×3',
        channels: midChannels,
        paramsCount: p2,
        activationNorm: 0.86,
        gradientNorm: backpropMode ? (useResidual ? 0.95 : 0.45) : 0.86,
        isActive: activeIdx === 1,
      },
      {
        id: 'conv3',
        name: '1×1 Expand',
        kernel: '1×1',
        channels: baseChannels,
        paramsCount: p3,
        activationNorm: 0.78,
        gradientNorm: backpropMode ? (useResidual ? 0.98 : 0.68) : 0.78,
        isActive: activeIdx === 2,
      },
    ];

    const inputX = 1.25;
    const residualFx = -0.35;
    const outputHx = useResidual ? Number((residualFx + inputX).toFixed(2)) : Math.max(0, residualFx);
    const retention = useResidual ? 92 : 28;

    return [
      {
        stepIndex: 0,
        title: `Input Tensor Blok Bottleneck (${stage.toUpperCase()})`,
        description: `Menyimpan referensi sinyal input x = ${inputX} dengan ${baseChannels} channel untuk jalur shortcut.`,
        highlightedLineNumber: 1,
        layers: makeLayers(-1),
        useResidual,
        inputX,
        residualFx: 0,
        outputHx: inputX,
        gradientRetentionPct: 100,
        phase: 'input',
        mathCalculations: {
          Stage: stage.toUpperCase(),
          Channel_Masuk: baseChannels,
          Input_x: inputX,
        },
      },
      {
        stepIndex: 1,
        title: `Kompresi & Konvolusi Spasial (${baseChannels} → ${midChannels} → ${baseChannels})`,
        description: `Melakukan 1×1 Reduce ke ${midChannels} channel, 3×3 Spatial Conv, lalu 1×1 Expand kembali ke ${baseChannels} channel.`,
        highlightedLineNumber: 3,
        layers: makeLayers(1),
        useResidual,
        inputX,
        residualFx,
        outputHx: residualFx,
        gradientRetentionPct: 78,
        phase: 'bottleneck',
        mathCalculations: {
          Total_Param_Blok: (p1 + p2 + p3).toLocaleString('id-ID'),
          Residual_F_x: residualFx,
        },
      },
      {
        stepIndex: 2,
        title: useResidual
          ? 'Penjumlahan Skip Connection: H(x) = F(x) + x'
          : 'Tanpa Skip Connection (Plain Network): H(x) = ReLU(F(x))',
        description: useResidual
          ? `Menjumlahkan F(x) = ${residualFx} dengan identity x = ${inputX} menghasilkan H(x) = ${outputHx} (sinyal tetap terjaga).`
          : `Karena F(x) = ${residualFx} negatif dan tanpa shortcut +x, aktivasi ReLU mematikan sinyal menjadi 0.`,
        highlightedLineNumber: 5,
        layers: makeLayers(2),
        useResidual,
        inputX,
        residualFx,
        outputHx,
        gradientRetentionPct: retention,
        phase: 'shortcut',
        mathCalculations: {
          'F(x)': residualFx,
          'Identity_x': inputX,
          'Output_H(x)': outputHx,
        },
      },
      {
        stepIndex: 3,
        title: 'Propagasi Gradien Backpropagation (50-Layer Depth)',
        description: useResidual
          ? `Jalur +x mempertahankan ${retention}% kekuatan gradien menembus kedalaman 50 layer.`
          : `Tanpa skip connection, gradien menyusut drastis hingga ${retention}% (vanishing gradient).`,
        highlightedLineNumber: 6,
        layers: makeLayers(2, true),
        useResidual,
        inputX,
        residualFx,
        outputHx,
        gradientRetentionPct: retention,
        phase: 'backprop',
        isTerminal: true,
        mathCalculations: {
          Mode: useResidual ? 'ResNet-50 (Skip +x)' : 'Plain-50 (Tanpa Skip)',
          Retensi_Gradien: `${retention}%`,
          Output_Akhir: outputHx,
        },
      },
    ];
  },
};
