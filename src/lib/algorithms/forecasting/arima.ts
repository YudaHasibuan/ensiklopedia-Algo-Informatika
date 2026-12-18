import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface ARIMAParams {
  p: number; // 1 or 2
  d: number; // 0 or 1
  q: number; // 0 or 1
}

export interface ARIMAPoint {
  t: number;
  label: string;
  actual: number | null;
  diffValue: number | null;
  forecast: number | null;
  upperBand: number | null;
  lowerBand: number | null;
}

export interface ARIMAStepState extends BaseStepState {
  series: ARIMAPoint[];
  acfLag1: number;
  acfLag2: number;
  rmse: number;
  aic: number;
  phase: 'raw' | 'differencing' | 'acf' | 'forecast';
}

const RAW_SERIES = [112, 118, 125, 130, 141, 148, 155, 166, 174, 185, 194, 206];

export const arimaModule: AlgorithmModule<ARIMAParams, ARIMAStepState> = {
  id: 'arima',
  name: 'ARIMA(p, d, q) Time-Series Forecasting',
  shortName: 'ARIMA(p,d,q)',
  domain: 'forecasting',
  difficulty: 'advanced',
  estimatedTimeMinutes: 25,
  tagline: 'Model ekonometrika deret waktu dengan differencing stasioneritas, komponen autoregressive, dan moving average residual.',

  history: {
    inventors: ['George E. P. Box', 'Gwilym M. Jenkins'],
    year: 1970,
    institutionOrContext: 'University of Wisconsin & Lancaster University',
    backgroundContext:
      'Metodologi Box-Jenkins pada 1970 menyatukan proses Autoregressive (AR), Integrated Differencing (I), dan Moving Average (MA) ke dalam kerangka ARIMA untuk memodelkan deret waktu non-stasioner secara sistematis.',
    originalPaper: {
      title: 'Time Series Analysis: Forecasting and Control',
      publishedIn: 'Holden-Day Series in Time Series Analysis',
      year: 1970,
    },
  },

  description: {
    overview:
      'ARIMA(p, d, q) menstasionerkan data melalui differencing orde-d, memodelkan ketergantungan pada p nilai sebelumnya (AR), dan mengoreksi q error prediksi sebelumnya (MA).',
    workflow: [
      {
        stepNumber: 1,
        title: 'Differencing Orde-d (Integrated)',
        description: 'Kurangi Y_t dengan Y_{t-1} untuk menghilangkan tren agar varians & rata-rata stabil.',
      },
      {
        stepNumber: 2,
        title: 'Identifikasi Autokorelasi (ACF/PACF)',
        description: 'Ukur korelasi antar lag untuk menentukan kekuatan komponen AR(p) dan MA(q).',
      },
      {
        stepNumber: 3,
        title: 'Proyeksi Multi-Step & Confidence Band',
        description: 'Hitung nilai prediksi ke depan beserta batas atas/bawah ketidakpastian (95% CI).',
      },
    ],
    howItWorks:
      'Komponen I(d) membuat data stasioner, AR(p) menangkap momentum perubahan sebelumnya, dan MA(q) meredam guncangan error masa lalu.',
    realWorldUseCases: [
      'Peramalan permintaan energi listrik, trafik jaringan, dan penjualan ritel.',
      'Proyeksi indikator makroekonomi dan inflasi.',
      'Perencanaan kapasitas inventori rantai pasok.',
    ],
    advantages: [
      'Mampu menangani deret waktu non-stasioner tanpa asumsi garis lurus kaku.',
      'Menyediakan interval kepercayaan (confidence band) yang terukur.',
    ],
    limitations: [
      'Memerlukan data historis yang cukup panjang dan pemilihan (p,d,q) yang tepat.',
      'Tidak menangkap pola musiman murni tanpa ekstensi SARIMA.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'Z = difference(Y, order = d)', indent: 0 },
    { lineNumber: 2, code: 'acf = computeACF(Z, lags = [1, 2])', indent: 0 },
    { lineNumber: 3, code: 'FOR t = p+1 TO T DO', indent: 0 },
    { lineNumber: 4, code: '  Z_hat[t] = c + SUM(phi_i * Z[t-i]) + SUM(theta_j * e[t-j])', indent: 1 },
    { lineNumber: 5, code: 'FOR h = 1 TO horizon DO', indent: 0 },
    { lineNumber: 6, code: '  Y_forecast[T+h] = invertDiff(Z_hat[T+h]) ± 1.96 * sigma * sqrt(h)', indent: 1 },
  ],

  quizzes: [
    {
      id: 'arima-q1',
      question: 'Apa fungsi utama parameter "d" (Integrated) pada model ARIMA(p, d, q)?',
      options: [
        'Menentukan jumlah lapisan neural network',
        'Menstasionerkan deret waktu melalui operasi differencing (Y_t - Y_{t-1})',
        'Menghapus seluruh outlier secara acak',
        'Menentukan ukuran jendela Moving Average sederhana',
      ],
      correctIndex: 1,
      explanation: 'Orde differencing d menghilangkan tren sehingga deret waktu menjadi stasioner sebelum dimodelkan AR dan MA.',
    },
  ],

  defaultParams: {
    p: 1,
    d: 1,
    q: 1,
  },

  generateSteps(params) {
    const { p, d, q } = params;
    const steps: ARIMAStepState[] = [];

    const diffSeries = RAW_SERIES.map((val, idx) =>
      d === 0 ? val : idx === 0 ? null : val - RAW_SERIES[idx - 1]
    );

    const validDiff = diffSeries.filter((v): v is number => v !== null);
    const meanDiff = validDiff.reduce((a, b) => a + b, 0) / validDiff.length;

    const acf = (lag: number) => {
      let num = 0;
      let den = 0;
      for (let i = 0; i < validDiff.length; i++) {
        den += Math.pow(validDiff[i] - meanDiff, 2);
        if (i >= lag) {
          num += (validDiff[i] - meanDiff) * (validDiff[i - lag] - meanDiff);
        }
      }
      return den === 0 ? 0 : Number((num / den).toFixed(3));
    };

    const acf1 = acf(1);
    const acf2 = acf(2);

    const basePoints: ARIMAPoint[] = RAW_SERIES.map((val, idx) => ({
      t: idx + 1,
      label: `B${idx + 1}`,
      actual: val,
      diffValue: null,
      forecast: null,
      upperBand: null,
      lowerBand: null,
    }));

    steps.push({
      stepIndex: 0,
      title: 'Inspeksi Deret Waktu Non-Stasioner Awal',
      description: `Memuat ${RAW_SERIES.length} observasi historis yang menunjukkan tren naik kontinu.`,
      highlightedLineNumber: 1,
      series: basePoints,
      acfLag1: 0,
      acfLag2: 0,
      rmse: 0,
      aic: 0,
      phase: 'raw',
      mathCalculations: {
        Model: `ARIMA(${p}, ${d}, ${q})`,
        Observasi_T: RAW_SERIES.length,
        Rentang_Nilai: `${RAW_SERIES[0]} → ${RAW_SERIES[RAW_SERIES.length - 1]}`,
      },
    });

    const diffPoints: ARIMAPoint[] = basePoints.map((pt, idx) => ({
      ...pt,
      diffValue: diffSeries[idx],
    }));

    steps.push({
      stepIndex: 1,
      title: `Transformasi Differencing Orde d = ${d}`,
      description:
        d === 1
          ? `Menghitung Z_t = Y_t - Y_{t-1} untuk menghilangkan tren. Rata-rata selisih = ${meanDiff.toFixed(2)}.`
          : 'Orde differencing d = 0: menggunakan seri level asli tanpa pengurangan selisih.',
      highlightedLineNumber: 1,
      series: diffPoints,
      acfLag1: 0,
      acfLag2: 0,
      rmse: 0,
      aic: 0,
      phase: 'differencing',
      mathCalculations: {
        Orde_d: d,
        Rata_Rata_Z: meanDiff.toFixed(2),
      },
    });

    steps.push({
      stepIndex: 2,
      title: 'Evaluasi Autokorelasi (ACF Lag 1 & Lag 2)',
      description: `Menghitung korelasi antar lag pada seri Z: ACF(1) = ${acf1}, ACF(2) = ${acf2} untuk kalibrasi AR(${p}) & MA(${q}).`,
      highlightedLineNumber: 2,
      series: diffPoints,
      acfLag1: acf1,
      acfLag2: acf2,
      rmse: 0,
      aic: 0,
      phase: 'acf',
      mathCalculations: {
        ACF_Lag_1: acf1,
        ACF_Lag_2: acf2,
        Komponen: `AR(${p}) + MA(${q})`,
      },
    });

    // Fit in-sample & project 4 future steps
    const phi1 = Math.max(0.25, Math.min(0.75, Math.abs(acf1) || 0.45));
    const phi2 = p === 2 ? 0.18 : 0;
    const theta1 = q >= 1 ? 0.32 : 0;

    const fitted: number[] = [RAW_SERIES[0]];
    const residuals: number[] = [0];

    for (let i = 1; i < RAW_SERIES.length; i++) {
      const prevDiff = i >= 2 ? RAW_SERIES[i - 1] - RAW_SERIES[i - 2] : meanDiff;
      const prevDiff2 = i >= 3 ? RAW_SERIES[i - 2] - RAW_SERIES[i - 3] : meanDiff;
      const prevErr = residuals[i - 1] || 0;

      const predDiff =
        d === 1
          ? meanDiff * (1 - phi1 - phi2) + phi1 * prevDiff + phi2 * prevDiff2 + theta1 * prevErr
          : RAW_SERIES[i - 1] * 0.96 + meanDiff * 0.5;
      const pred = d === 1 ? RAW_SERIES[i - 1] + predDiff : predDiff;
      fitted.push(Number(pred.toFixed(2)));
      residuals.push(RAW_SERIES[i] - pred);
    }

    const sqErr = residuals.slice(1).reduce((s, e) => s + e * e, 0);
    const rmse = Number(Math.sqrt(sqErr / Math.max(1, residuals.length - 1)).toFixed(2));
    const aic = Number((RAW_SERIES.length * Math.log(Math.max(0.1, sqErr / RAW_SERIES.length)) + 2 * (p + q + 1)).toFixed(2));

    const finalSeries: ARIMAPoint[] = diffPoints.map((pt, idx) => ({
      ...pt,
      forecast: fitted[idx],
    }));

    let lastVal = RAW_SERIES[RAW_SERIES.length - 1];
    let lastDiff = RAW_SERIES[RAW_SERIES.length - 1] - RAW_SERIES[RAW_SERIES.length - 2];
    let lastErr = residuals[residuals.length - 1];

    for (let h = 1; h <= 4; h++) {
      const nextDiff =
        d === 1
          ? meanDiff * (1 - phi1 - phi2) + phi1 * lastDiff + phi2 * meanDiff + theta1 * (h === 1 ? lastErr : 0)
          : meanDiff * 0.95;
      const nextVal = Number((lastVal + nextDiff).toFixed(2));
      const margin = Number((1.96 * rmse * Math.sqrt(h)).toFixed(2));

      finalSeries.push({
        t: RAW_SERIES.length + h,
        label: `F+${h}`,
        actual: null,
        diffValue: Number(nextDiff.toFixed(2)),
        forecast: nextVal,
        upperBand: Number((nextVal + margin).toFixed(2)),
        lowerBand: Number((nextVal - margin).toFixed(2)),
      });

      lastDiff = nextDiff;
      lastVal = nextVal;
      lastErr = 0;
    }

    steps.push({
      stepIndex: 3,
      title: 'Proyeksi Multi-Step ARIMA & Pita Kepercayaan 95%',
      description: `Memproyeksikan 4 periode ke depan (F+1 s/d F+4) dengan RMSE = ${rmse} dan AIC = ${aic}.`,
      highlightedLineNumber: 6,
      series: finalSeries,
      acfLag1: acf1,
      acfLag2: acf2,
      rmse,
      aic,
      phase: 'forecast',
      isTerminal: true,
      mathCalculations: {
        Model: `ARIMA(${p},${d},${q})`,
        RMSE: rmse,
        AIC: aic,
        'Proyeksi_F+4': finalSeries[finalSeries.length - 1].forecast ?? 0,
      },
    });

    return steps;
  },
};

