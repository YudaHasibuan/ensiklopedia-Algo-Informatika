import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface YOLOParams {
  iouThreshold: number;  // 0.3, 0.5, 0.7
  confThreshold: number; // 0.4, 0.6
}

export interface BBoxCandidate {
  id: string;
  label: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  confidence: number;
  status: 'pending' | 'kept' | 'suppressed';
  iouWithBest?: number;
}

export interface YOLOStepState extends BaseStepState {
  gridSize: number;
  boxes: BBoxCandidate[];
  activeBoxId: string | null;
  referenceBoxId: string | null;
  phase: 'grid' | 'confidence' | 'nms' | 'done';
}

const RAW_BOXES: Omit<BBoxCandidate, 'status'>[] = [
  { id: 'B1', label: 'Mobil', x1: 1.2, y1: 1.4, x2: 4.0, y2: 3.6, confidence: 0.92 },
  { id: 'B2', label: 'Mobil', x1: 1.5, y1: 1.6, x2: 4.3, y2: 3.8, confidence: 0.78 },
  { id: 'B3', label: 'Mobil', x1: 1.0, y1: 1.2, x2: 3.4, y2: 3.3, confidence: 0.61 },
  { id: 'B4', label: 'Orang', x1: 4.2, y1: 2.0, x2: 5.6, y2: 5.0, confidence: 0.86 },
  { id: 'B5', label: 'Orang', x1: 4.4, y1: 2.3, x2: 5.7, y2: 5.2, confidence: 0.54 },
];

function computeIoU(a: Omit<BBoxCandidate, 'status'>, b: Omit<BBoxCandidate, 'status'>): number {
  const ix1 = Math.max(a.x1, b.x1);
  const iy1 = Math.max(a.y1, b.y1);
  const ix2 = Math.min(a.x2, b.x2);
  const iy2 = Math.min(a.y2, b.y2);

  const interArea = Math.max(0, ix2 - ix1) * Math.max(0, iy2 - iy1);
  const areaA = (a.x2 - a.x1) * (a.y2 - a.y1);
  const areaB = (b.x2 - b.x1) * (b.y2 - b.y1);
  const unionArea = areaA + areaB - interArea;
  return unionArea <= 0 ? 0 : Number((interArea / unionArea).toFixed(3));
}

export const yoloModule: AlgorithmModule<YOLOParams, YOLOStepState> = {
  id: 'yolo',
  name: 'YOLO (Grid, IoU & Non-Max Suppression)',
  shortName: 'YOLO IoU/NMS',
  domain: 'computer-vision',
  difficulty: 'intermediate',
  estimatedTimeMinutes: 20,
  tagline: 'Deteksi objek real-time dengan pembagian grid S×S, skor IoU, dan pemangkasan kotak bertumpuk NMS.',

  history: {
    inventors: ['Joseph Redmon', 'Santosh Divvala', 'Ross Girshick', 'Ali Farhadi'],
    year: 2016,
    institutionOrContext: 'University of Washington & Allen Institute for AI',
    backgroundContext:
      'YOLO (You Only Look Once) merevolusi deteksi objek pada 2016 dengan memandang deteksi sebagai masalah regresi tunggal dalam satu kali forward pass melalui pembagian grid S×S dan penyaringan Non-Maximum Suppression.',
    originalPaper: {
      title: 'You Only Look Once: Unified, Real-Time Object Detection',
      publishedIn: 'IEEE Conference on Computer Vision and Pattern Recognition (CVPR)',
      year: 2016,
    },
  },

  description: {
    overview:
      'YOLO memprediksi banyak bounding box sekaligus di atas grid S×S, menyaring kotak berkeyakinan rendah, lalu memakai IoU + Non-Max Suppression (NMS) agar tiap objek hanya memiliki satu kotak terbaik.',
    workflow: [
      {
        stepNumber: 1,
        title: 'Pembagian Grid S×S & Prediksi BBox',
        description: 'Setiap sel grid memprediksi koordinat bounding box serta skor confidence keberadaan objek.',
      },
      {
        stepNumber: 2,
        title: 'Filter Confidence Threshold',
        description: 'Buang kotak kandidat dengan skor confidence di bawah ambang batas.',
      },
      {
        stepNumber: 3,
        title: 'Hitung IoU & Non-Max Suppression',
        description: 'Pilih kotak confidence tertinggi, hitung IoU terhadap kotak lain, lalu pangkas yang IoU ≥ threshold.',
      },
    ],
    howItWorks:
      'IoU = Area Irisan / Area Gabungan mengukur seberapa besar dua bounding box saling bertumpuk pada objek yang sama.',
    realWorldUseCases: [
      'Deteksi pejalan kaki dan kendaraan real-time pada kamera dasbor (ADAS).',
      'Penghitungan stok barang atau pemantauan CCTV cerdas.',
      'Pelacakan pemain dan bola dalam analitik olahraga.',
    ],
    advantages: [
      'Sangat cepat (real-time) karena hanya melakukan satu kali evaluasi citra.',
      'Memahami konteks global gambar sehingga minim false positive di latar belakang.',
    ],
    limitations: [
      'Sensitif terhadap pemilihan threshold IoU ketika banyak objek saling berdekatan.',
      'Objek berukuran sangat kecil dalam satu sel grid lebih menantang dideteksi.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'boxes = filter(B, b => b.conf >= confThreshold)', indent: 0 },
    { lineNumber: 2, code: 'sortDescending(boxes, by = confidence)', indent: 0 },
    { lineNumber: 3, code: 'WHILE boxes is not empty DO', indent: 0 },
    { lineNumber: 4, code: '  best = popFirst(boxes); keep(best)', indent: 1 },
    { lineNumber: 5, code: '  boxes = filter(boxes, b => IoU(best, b) < iouThreshold)', indent: 1 },
  ],

  quizzes: [
    {
      id: 'yolo-q1',
      question: 'Apa yang terjadi pada kotak kandidat B jika nilai IoU(Best, B) ≥ iouThreshold saat proses NMS?',
      options: [
        'Kotak B dipertahankan sebagai objek terpisah',
        'Kotak B dipangkas (suppressed) karena dianggap mendeteksi objek yang sama',
        'Confidence kotak B dinaikkan menjadi 1.0',
        'Ukuran grid S×S digandakan',
      ],
      correctIndex: 1,
      explanation: 'IoU tinggi berarti tumpang tindih besar pada objek yang sama, sehingga kotak ber-confidence lebih rendah dipangkas.',
    },
  ],

  defaultParams: {
    iouThreshold: 0.5,
    confThreshold: 0.5,
  },

  generateSteps(params): YOLOStepState[] {
    const { iouThreshold, confThreshold } = params;
    const steps: YOLOStepState[] = [];

    const initialBoxes: BBoxCandidate[] = RAW_BOXES.map((b) => ({ ...b, status: 'pending' }));
    steps.push({
      stepIndex: 0,
      title: 'Prediksi Bounding Box pada Grid 6×6',
      description: `Model menghasilkan ${initialBoxes.length} kandidat bounding box di atas grid 6×6.`,
      highlightedLineNumber: 1,
      gridSize: 6,
      boxes: initialBoxes.map((b) => ({ ...b })),
      activeBoxId: null,
      referenceBoxId: null,
      phase: 'grid',
      mathCalculations: {
        Grid: '6 × 6',
        Kandidat_Awal: initialBoxes.length,
        Conf_Threshold: confThreshold,
        IoU_Threshold: iouThreshold,
      },
    });

    const filtered: BBoxCandidate[] = initialBoxes
      .map((b) => ({
        ...b,
        status: b.confidence < confThreshold ? ('suppressed' as const) : ('pending' as const),
      }))
      .sort((a, b) => b.confidence - a.confidence);

    steps.push({
      stepIndex: 1,
      title: `Penyaringan Confidence ≥ ${confThreshold}`,
      description: `Mengurutkan kotak berdasarkan confidence dan memangkas kotak di bawah ${confThreshold}.`,
      highlightedLineNumber: 2,
      gridSize: 6,
      boxes: filtered.map((b) => ({ ...b })),
      activeBoxId: null,
      referenceBoxId: null,
      phase: 'confidence',
      mathCalculations: {
        Lolos_Confidence: filtered.filter((b) => b.status === 'pending').length,
        Dipangkas_Conf: filtered.filter((b) => b.status === 'suppressed').length,
      },
    });

    const working = filtered.map((b) => ({ ...b }));
    for (let i = 0; i < working.length; i++) {
      if (working[i].status !== 'pending') continue;
      const best = working[i];
      best.status = 'kept';

      let suppressedCount = 0;
      let maxIoU = 0;
      for (let j = i + 1; j < working.length; j++) {
        if (working[j].status !== 'pending') continue;
        if (working[j].label !== best.label) continue;
        const iou = computeIoU(best, working[j]);
        working[j].iouWithBest = iou;
        if (iou > maxIoU) maxIoU = iou;
        if (iou >= iouThreshold) {
          working[j].status = 'suppressed';
          suppressedCount++;
        }
      }

      steps.push({
        stepIndex: steps.length,
        title: `NMS: Pilih ${best.id} (${best.label}, conf=${best.confidence})`,
        description: `Menjadikan ${best.id} sebagai acuan dan memangkas ${suppressedCount} kotak bertumpuk (IoU ≥ ${iouThreshold}).`,
        highlightedLineNumber: 5,
        gridSize: 6,
        boxes: working.map((b) => ({ ...b })),
        activeBoxId: best.id,
        referenceBoxId: best.id,
        phase: 'nms',
        mathCalculations: {
          Box_Terpilih: `${best.id} (${best.label})`,
          IoU_Tertinggi_Lawan: maxIoU,
          Kotak_Dipangkas: suppressedCount,
        },
      });
    }

    const kept = working.filter((b) => b.status === 'kept');
    steps.push({
      stepIndex: steps.length,
      title: 'Deteksi Akhir Pasca-NMS Selesai',
      description: `Tersisa ${kept.length} objek unik (${kept.map((k) => `${k.id}:${k.label}`).join(', ')}).`,
      highlightedLineNumber: 5,
      gridSize: 6,
      boxes: working.map((b) => ({ ...b })),
      activeBoxId: null,
      referenceBoxId: null,
      phase: 'done',
      isTerminal: true,
      mathCalculations: {
        Objek_Final: kept.length,
        Total_Dipangkas: working.filter((b) => b.status === 'suppressed').length,
      },
    });

    return steps;
  },
};

