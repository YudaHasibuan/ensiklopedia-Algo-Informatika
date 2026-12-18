import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface HoltWintersParams {
  alpha: number; // Level smoothing
  beta: number;  // Trend smoothing
  gamma: number; // Seasonal smoothing
}

export interface HWPoint {
  t: number;
  label: string;
  actual: number | null;
  level: number | null;
  trend: number | null;
  seasonal: number | null;
  forecast: number | null;
}

export interface HoltWintersStepState extends BaseStepState {
  points: HWPoint[];
  seasonLength: number;
  mape: number;
  rmse: number;
  phase: 'init' | 'decompose' | 'forecast';
}

// 3 full seasons of 4 quarters with upward trend + Q4 seasonal peaks
const SEASONAL_DATA = [42, 54, 48, 72, 50, 63, 56, 84, 58, 73, 66, 96];

export const holtWintersModule: AlgorithmModule<HoltWintersParams, HoltWintersStepState> = {
  id: 'holt-winters',
  name: 'Holt-Winters (Triple Exponential Smoothing)',
  shortName: 'Holt-Winters',
  domain: 'forecasting',
  difficulty: 'advanced',
  estimatedTimeMinutes: 22,
  tagline: 'Peramalan deret waktu dengan dekomposisi Level, Trend, dan Seasonality secara simultan.',

  history: {
    inventors: ['Charles C. Holt', 'Peter R. Winters'],
    year: 1960,
    institutionOrContext: 'Carnegie Institute of Technology',
    backgroundContext:
      'Peter Winters pada tahun 1960 memperluas metode tren Charles Holt dengan menambahkan persamaan pemulusan ketiga untuk menangkap fluktuasi musiman periodik (seasonality) pada data penjualan dan produksi.',
    originalPaper: {
      title: 'Forecasting Sales by Exponentially Weighted Moving Averages',
      publishedIn: 'Management Science (Vol. 6, No. 3)',
      year: 1960,
    },
  },

  description: {
    overview:
      'Holt-Winters memelihara tiga komponen status yang terus diperbarui: Level (L_t), Tren (b_t), dan Faktor Musiman (S_t) menggunakan bobot α, β, dan γ.',
    workflow: [
      {
        stepNumber: 1,
        title: 'Inisialisasi Level, Tren & Musiman Awal',
        description: 'Gunakan satu siklus musiman penuh (m = 4 kuartal) untuk mengekstrak indeks musiman awal S_t.',
      },
      {
        stepNumber: 2,
        title: 'Pembaruan Simultan (L_t, b_t, S_t)',
        description: 'Perbarui level yang sudah di-deseasonalize, kemiringan tren, dan komponen musiman per periode.',
      },
      {
        stepNumber: 3,
        title: 'Proyeksi Gelombang Musiman ke Depan',
        description: 'Hitung ramalan F_{t+h} = L_t + h·b_t + S_{t+h-m} untuk satu siklus berikutnya.',
      },
    ],
    howItWorks:
      'Dengan memisahkan pola musiman berulang (misalnya lonjakan kuartal ke-4), model memproyeksikan tren naik sekaligus menjaga ritme gelombang musimannya.',
    realWorldUseCases: [
      'Prediksi penjualan ritel kuartalan atau lonjakan belanja akhir tahun.',
      'Peramalan beban konsumsi listrik harian/musiman.',
      'Proyeksi okupansi hotel dan pariwisata musiman.',
    ],
    advantages: [
      'Menangkap tren dan pola musiman secara bersamaan.',
      'Ringan secara komputasi dan adaptif terhadap perubahan pola terbaru.',
    ],
    limitations: [
      'Memerlukan minimal dua siklus musiman penuh untuk kalibrasi awal.',
      'Panjang periode musiman (m) harus diketahui sebelumnya.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'L[t] = alpha * (Y[t] - S[t-m]) + (1 - alpha) * (L[t-1] + b[t-1])', indent: 0 },
    { lineNumber: 2, code: 'b[t] = beta * (L[t] - L[t-1]) + (1 - beta) * b[t-1]', indent: 0 },
    { lineNumber: 3, code: 'S[t] = gamma * (Y[t] - L[t]) + (1 - gamma) * S[t-m]', indent: 0 },
    { lineNumber: 4, code: 'F[t+h] = L[t] + h * b[t] + S[t + h - m]', indent: 0 },
  ],

  quizzes: [
    {
      id: 'hw-q1',
      question: 'Apa peran parameter gamma (γ) pada metode Holt-Winters?',
      options: [
        'Mengatur kecepatan adaptasi komponen Level',
        'Mengatur kecepatan adaptasi komponen Tren',
        'Mengatur kecepatan adaptasi komponen Musiman (Seasonality)',
        'Menghapus komponen tren sepenuhnya',
      ],
      correctIndex: 2,
      explanation: 'α mengatur Level, β mengatur Tren, dan γ mengatur pembaruan komponen Musiman (Seasonality).',
    },
  ],

  defaultParams: {
    alpha: 0.4,
    beta: 0.3,
    gamma: 0.5,
  },

  generateSteps(params) {
    const { alpha, beta, gamma } = params;
    const m = 4;
    const steps: HoltWintersStepState[] = [];

    const initialLevel = SEASONAL_DATA.slice(0, m).reduce((a, b) => a + b, 0) / m;
    const nextLevel = SEASONAL_DATA.slice(m, 2 * m).reduce((a, b) => a + b, 0) / m;
    const initialTrend = (nextLevel - initialLevel) / m;
    const initialSeasonals = SEASONAL_DATA.slice(0, m).map((v) => v - initialLevel);

    const initPoints: HWPoint[] = SEASONAL_DATA.map((val, idx) => ({
      t: idx + 1,
      label: `Q${(idx % m) + 1}'${Math.floor(idx / m) + 1}`,
      actual: val,
      level: idx < m ? Number(initialLevel.toFixed(1)) : null,
      trend: idx < m ? Number(initialTrend.toFixed(2)) : null,
      seasonal: idx < m ? Number(initialSeasonals[idx].toFixed(1)) : null,
      forecast: null,
    }));

    steps.push({
      stepIndex: 0,
      title: 'Inisialisasi Siklus Musiman Awal (m = 4 Kuartal)',
      description: `Menghitung Level awal L0 = ${initialLevel.toFixed(1)} dan Tren awal b0 = ${initialTrend.toFixed(2)} dari 3 tahun data kuartalan.`,
      highlightedLineNumber: 1,
      points: initPoints,
      seasonLength: m,
      mape: 0,
      rmse: 0,
      phase: 'init',
      mathCalculations: {
        Alpha_Level: alpha,
        Beta_Trend: beta,
        Gamma_Seasonal: gamma,
        Periode_Musim_m: m,
      },
    });

    const levels: number[] = [];
    const trends: number[] = [];
    const seasonals: number[] = [...initialSeasonals];
    const forecasts: (number | null)[] = Array(SEASONAL_DATA.length).fill(null);

    let prevL = initialLevel;
    let prevB = initialTrend;
    let sqErr = 0;
    let absPctErr = 0;
    let evalCount = 0;

    for (let t = 0; t < SEASONAL_DATA.length; t++) {
      const y = SEASONAL_DATA[t];
      const sPrev = seasonals[t];
      const f = prevL + prevB + sPrev;
      if (t >= m) {
        forecasts[t] = Number(f.toFixed(2));
        const err = y - f;
        sqErr += err * err;
        absPctErr += Math.abs(err / y);
        evalCount++;
      }

      const currL = alpha * (y - sPrev) + (1 - alpha) * (prevL + prevB);
      const currB = beta * (currL - prevL) + (1 - beta) * prevB;
      const currS = gamma * (y - currL) + (1 - gamma) * sPrev;

      levels.push(Number(currL.toFixed(2)));
      trends.push(Number(currB.toFixed(2)));
      seasonals.push(Number(currS.toFixed(2)));

      prevL = currL;
      prevB = currB;
    }

    const rmse = Number(Math.sqrt(sqErr / Math.max(1, evalCount)).toFixed(2));
    const mape = Number(((absPctErr / Math.max(1, evalCount)) * 100).toFixed(2));

    const decomposedPoints: HWPoint[] = SEASONAL_DATA.map((val, idx) => ({
      t: idx + 1,
      label: `Q${(idx % m) + 1}'${Math.floor(idx / m) + 1}`,
      actual: val,
      level: levels[idx],
      trend: trends[idx],
      seasonal: seasonals[idx + m],
      forecast: forecasts[idx],
    }));

    steps.push({
      stepIndex: 1,
      title: 'Dekomposisi Level (L_t), Tren (b_t), & Musiman (S_t)',
      description: `Seluruh 12 kuartal didekomposisi secara adaptif. Level akhir = ${prevL.toFixed(1)}, Tren = +${prevB.toFixed(2)}/kuartal.`,
      highlightedLineNumber: 3,
      points: decomposedPoints,
      seasonLength: m,
      mape,
      rmse,
      phase: 'decompose',
      mathCalculations: {
        Level_Akhir: prevL.toFixed(2),
        Tren_Akhir: `+${prevB.toFixed(2)}`,
        RMSE_InSample: rmse,
        MAPE_InSample: `${mape}%`,
      },
    });

    const finalPoints = [...decomposedPoints];
    for (let h = 1; h <= m; h++) {
      const sIndex = SEASONAL_DATA.length + ((h - 1) % m);
      const sVal = seasonals[sIndex];
      const pred = Number((prevL + h * prevB + sVal).toFixed(2));

      finalPoints.push({
        t: SEASONAL_DATA.length + h,
        label: `Q${h}'4`,
        actual: null,
        level: Number((prevL + h * prevB).toFixed(2)),
        trend: Number(prevB.toFixed(2)),
        seasonal: Number(sVal.toFixed(2)),
        forecast: pred,
      });
    }

    steps.push({
      stepIndex: 2,
      title: 'Proyeksi 1 Siklus Musiman Masa Depan (Q1–Q4 Tahun Ke-4)',
      description: `Memproyeksikan 4 kuartal ke depan dengan mempertahankan puncak musiman Q4 (${finalPoints[finalPoints.length - 1].forecast}).`,
      highlightedLineNumber: 4,
      points: finalPoints,
      seasonLength: m,
      mape,
      rmse,
      phase: 'forecast',
      isTerminal: true,
      mathCalculations: {
        'Proyeksi_Q1\'4': finalPoints[SEASONAL_DATA.length].forecast ?? 0,
        'Proyeksi_Q4\'4': finalPoints[finalPoints.length - 1].forecast ?? 0,
        RMSE: rmse,
        MAPE: `${mape}%`,
      },
    });

    return steps;
  },
};

