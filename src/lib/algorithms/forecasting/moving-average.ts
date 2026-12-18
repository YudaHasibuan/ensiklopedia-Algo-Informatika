import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface TimeSeriesPoint {
  t: number;
  label: string;
  actual: number;
  forecast?: number;
  error?: number;
  isCurrentWindow?: boolean;
}

export interface ForecastingStepState extends BaseStepState {
  dataPoints: TimeSeriesPoint[];
  currentPeriod: number;
  windowSize: number;
  alpha: number;
  mae: number;
  rmse: number;
  methodType: 'sma' | 'ses';
}

export interface ForecastingParams {
  methodType: 'sma' | 'ses';
  windowSize: number;
  alpha: number;
}

export const forecastingModule: AlgorithmModule<ForecastingParams, ForecastingStepState> = {
  id: 'moving-average',
  name: 'Moving Average & Exponential Smoothing',
  shortName: 'Peramalan Tren (SMA/SES)',
  domain: 'forecasting',
  difficulty: 'beginner',
  estimatedTimeMinutes: 15,
  tagline: 'Metode peramalan deret waktu klasik untuk menghaluskan fluktuasi acak dan memproyeksikan tren.',

  history: {
    inventors: ['Charles C. Holt', 'Peter R. Winters'],
    year: 1957,
    institutionOrContext: 'Carnegie Institute of Technology & Office of Naval Research',
    backgroundContext:
      'Metode perataan eksponensial (Exponential Smoothing) dikembangkan oleh Charles C. Holt pada tahun 1957 di Carnegie Institute of Technology untuk riset persediaan logistik Angkatan Laut AS. Metode ini kemudian disempurnakan bersama muridnya, Peter Winters pada tahun 1960 untuk menangani komponen musiman (dikenal sebagai model Holt-Winters). Model ini menjadi fondasi utama sistem ERP dan perencanaan rantai pasok industri modern.',
    originalPaper: {
      title: 'Forecasting Seasonals and Trends by Exponentially Weighted Moving Averages',
      publishedIn: 'Office of Naval Research, Research Memorandum No. 52',
      year: 1957,
    },
  },

  description: {
    overview:
      'Simple Moving Average (SMA) dan Single Exponential Smoothing (SES) adalah dua teknik statistik deret waktu paling populer untuk menyaring derau (noise) dan memperkirakan nilai masa depan. SMA merata-ratakan N data terakhir dengan bobot yang sama, sedangkan SES memberikan bobot yang menurun secara eksponensial terhadap data yang lebih lampau.',
    workflow: [
      {
        stepNumber: 1,
        title: 'Penentuan Horizon Jendela (N) atau Bobot Alpha (α)',
        description:
          'Pengguna memilih ukuran jendela geser N untuk SMA, atau parameter penghalusan α (antara 0 hingga 1) untuk SES.',
      },
      {
        stepNumber: 2,
        title: 'Penggeseran Jendela Data (Sliding Window)',
        description:
          'Pada setiap periode waktu t, algoritma mengamati subset data historis tepat di belakang periode tersebut.',
      },
      {
        stepNumber: 3,
        title: 'Komputasi Nilai Ramalan',
        description:
          'Nilai ramalan periode berikutnya dihitung: rerata aritmatika untuk SMA, atau kombinasi linear berbobot antara data aktual saat ini dengan ramalan sebelumnya untuk SES.',
      },
      {
        stepNumber: 4,
        title: 'Evaluasi Metrik Kesalahan (MAE & RMSE)',
        description:
          'Algoritma menghitung deviasi mutlak (Mean Absolute Error) dan kuadrat galat (Root Mean Squared Error) untuk mengukur akurasi peramalan.',
      },
    ],
    howItWorks:
      'Untuk Simple Moving Average: ŷ_{t+1} = (1/N) * Σ y_{t-i}. Untuk Exponential Smoothing: ŷ_{t+1} = α * y_t + (1 - α) * ŷ_t. Nilai α mendekati 1 membuat model sangat responsif terhadap perubahan terkini, sedangkan α mendekati 0 menghasilkan garis ramalan yang sangat halus dan stabil.',
    realWorldUseCases: [
      'Peramalan Penjualan Ritel & Perencanaan Inventaris Barang',
      'Analisis Tren Pasar Saham (Indikator SMA-20, SMA-50, EMA-200)',
      'Manajemen Kapasitas Server Jaringan Komputer',
      'Prediksi Konsumsi Listrik Harian Rumah Tangga',
    ],
    advantages: [
      'Sangat ringan dihitung dan tidak membutuhkan daya komputasi tinggi.',
      'Sangat efektif untuk data deret waktu stasioner dengan fluktuasi acak konstan.',
      'Mudah dipahami dan diterapkan di spreadsheet maupun sistem produksi.',
    ],
    limitations: [
      'SMA mengalami keterlambatan fase (lagging behind the trend) jika data memiliki tren naik/turun yang curam.',
      'Metode SES tunggal tidak dapat memodelkan musiman siklik secara langsung tanpa ekstensi Holt-Winters.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'function SimpleMovingAverage(data, window_size):', indent: 0 },
    { lineNumber: 2, code: 'forecasts = []', indent: 1 },
    { lineNumber: 3, code: 'for t from window_size to len(data):', indent: 1 },
    { lineNumber: 4, code: '  window_slice = data[t - window_size : t]', indent: 2 },
    { lineNumber: 5, code: '  forecast = sum(window_slice) / window_size', indent: 2 },
    { lineNumber: 6, code: '  forecasts.append((t, forecast))', indent: 2 },
    { lineNumber: 7, code: 'return forecasts', indent: 1 },
    { lineNumber: 8, code: '', indent: 0 },
    { lineNumber: 9, code: 'function ExponentialSmoothing(data, alpha):', indent: 0 },
    { lineNumber: 10, code: 'forecast[0] = data[0]', indent: 1 },
    { lineNumber: 11, code: 'for t from 1 to len(data):', indent: 1 },
    { lineNumber: 12, code: '  forecast[t] = alpha * data[t-1] + (1 - alpha) * forecast[t-1]', indent: 2 },
    { lineNumber: 13, code: 'return forecast', indent: 1 },
  ],

  quizzes: [
    {
      id: 'fc-q1',
      question: 'Apa perbedaan utama antara Simple Moving Average (SMA) dan Exponential Smoothing (SES)?',
      options: [
        'SMA memberi bobot sama rata ke semua titik dalam jendela, sedangkan SES memberi bobot lebih besar ke data terbaru',
        'SMA untuk data bulanan, SES untuk data tahunan',
        'SES tidak menggunakan rumus matematika',
        'SMA selalu menghasilkan nilai negatif',
      ],
      correctIndex: 0,
      explanation:
        'SMA memperlakukan seluruh N titik data masa lalu dengan bobot yang sama persis (1/N), sedangkan SES memberikan bobot yang meluruh secara eksponensial seiring bertambahnya usia data.',
    },
    {
      id: 'fc-q2',
      question: 'Apa efek mengatur parameter alpha (α) mendekati angka 1.0 pada SES?',
      options: [
        'Model menjadi sangat halus dan lambat merespons',
        'Model menjadi sangat responsif mengikuti lonjakan data aktual terkini',
        'Nilai ramalan menjadi selalu nol',
        'Ukuran dataset otomatis membesar',
      ],
      correctIndex: 1,
      explanation:
        'Jika α = 1.0, rumus menjadi ŷ_{t+1} = 1.0 * y_t + 0 = y_t (ramalan hanya menjiplak nilai data aktual sebelumnya secara instan).',
    },
    {
      id: 'fc-q3',
      question: 'Siapakah tokoh yang memelopori perataan eksponensial untuk Angkatan Laut AS pada 1957?',
      options: ['Charles C. Holt', 'John von Neumann', 'Claude Shannon', 'Thomas Bayes'],
      correctIndex: 0,
      explanation:
        'Charles C. Holt merumuskan exponential smoothing pada tahun 1957 di Carnegie Institute of Technology untuk riset logistik Office of Naval Research.',
    },
  ],

  defaultParams: {
    methodType: 'sma',
    windowSize: 3,
    alpha: 0.3,
  },

  generateSteps: (params: ForecastingParams): ForecastingStepState[] => {
    const { methodType, windowSize, alpha } = params;

    // Monthly historical sales data (12 periods)
    const rawData = [
      { t: 1, label: 'Jan', actual: 42 },
      { t: 2, label: 'Feb', actual: 48 },
      { t: 3, label: 'Mar', actual: 45 },
      { t: 4, label: 'Apr', actual: 55 },
      { t: 5, label: 'Mei', actual: 52 },
      { t: 6, label: 'Jun', actual: 64 },
      { t: 7, label: 'Jul', actual: 60 },
      { t: 8, label: 'Agu', actual: 72 },
      { t: 9, label: 'Sep', actual: 68 },
      { t: 10, label: 'Okt', actual: 80 },
      { t: 11, label: 'Nov', actual: 76 },
      { t: 12, label: 'Des', actual: 88 },
    ];

    const steps: ForecastingStepState[] = [];

    // Step 0: Initial Raw Data Overview
    steps.push({
      stepIndex: 0,
      title: 'Inisialisasi Deret Waktu Historis (12 Periode)',
      description: `Data aktual penjualan bulanan (Januari - Desember) ditampilkan. Metode yang dipilih: ${
        methodType === 'sma' ? `Simple Moving Average (N=${windowSize})` : `Exponential Smoothing (α=${alpha})`
      }.`,
      highlightedLineNumber: methodType === 'sma' ? 1 : 9,
      mathCalculations: {
        'Metode Terpilih': methodType === 'sma' ? 'SMA (Rerata Bergerak)' : 'SES (Perataan Eksponensial)',
        'Ukuran Window N': windowSize,
        'Parameter Alpha α': alpha,
        'Total Periode Historis': rawData.length,
      },
      dataPoints: rawData.map((d) => ({ ...d })),
      currentPeriod: 0,
      windowSize,
      alpha,
      mae: 0,
      rmse: 0,
      methodType,
    });

    let currentForecasts: TimeSeriesPoint[] = rawData.map((d) => ({ ...d }));

    if (methodType === 'sma') {
      let stepCount = 1;
      let cumAbsErr = 0;
      let cumSqErr = 0;
      let evaluatedCount = 0;

      for (let t = windowSize; t < rawData.length; t++) {
        const windowSlice = rawData.slice(t - windowSize, t);
        const sum = windowSlice.reduce((acc, curr) => acc + curr.actual, 0);
        const forecastVal = Number((sum / windowSize).toFixed(1));
        const err = Number(Math.abs(rawData[t].actual - forecastVal).toFixed(1));

        cumAbsErr += err;
        cumSqErr += err * err;
        evaluatedCount++;

        const currentMae = Number((cumAbsErr / evaluatedCount).toFixed(2));
        const currentRmse = Number(Math.sqrt(cumSqErr / evaluatedCount).toFixed(2));

        currentForecasts = currentForecasts.map((pt, idx) => {
          if (idx === t) {
            return { ...pt, forecast: forecastVal, error: err };
          }
          const isWindow = idx >= t - windowSize && idx < t;
          return { ...pt, isCurrentWindow: isWindow };
        });

        steps.push({
          stepIndex: stepCount++,
          title: `Periode ${rawData[t].label}: Ramalan Berbasis ${windowSize} Bulan Terakhir`,
          description: `Jendela data [${windowSlice.map((w) => w.label).join(', ')}] dijumlahkan (${sum}) lalu dibagi ${windowSize}. Hasil ramalan untuk ${
            rawData[t].label
          } = ${forecastVal} (Nilai aktual = ${rawData[t].actual}, Selisih galat = ${err}).`,
          highlightedLineNumber: 5,
          mathCalculations: {
            'Periode Evaluasi': rawData[t].label,
            'Jendela Data Terpakai': windowSlice.map((w) => `${w.label}:${w.actual}`).join(' + '),
            'Perhitungan Rerata': `${sum} / ${windowSize} = ${forecastVal}`,
            'Error Mutlak |Aktual - Ramalan|': err,
            'Kumulatif MAE': currentMae,
            'Kumulatif RMSE': currentRmse,
          },
          dataPoints: currentForecasts.map((d) => ({ ...d })),
          currentPeriod: t + 1,
          windowSize,
          alpha,
          mae: currentMae,
          rmse: currentRmse,
          methodType,
        });
      }

      // Final Step: Next Period Forecast
      const lastWindow = rawData.slice(rawData.length - windowSize);
      const nextForecast = Number(
        (lastWindow.reduce((acc, curr) => acc + curr.actual, 0) / windowSize).toFixed(1)
      );

      steps.push({
        stepIndex: stepCount,
        title: 'Proyeksi Masa Depan (Periode Jan Tahun Depan)',
        description: `Berdasarkan ${windowSize} bulan terakhir (${lastWindow.map((w) => w.label).join(', ')}), proyeksi ramalan penjualan untuk periode Januari berikutnya adalah ${nextForecast} unit.`,
        highlightedLineNumber: 6,
        mathCalculations: {
          'Periode Target': 'Januari (Tahun Depan)',
          'Estimasi Penjualan ŷ': nextForecast,
          'Akurasi Rata-rata MAE': steps[steps.length - 1].mae,
          'Status': 'PROYEKSI SELESAI',
        },
        dataPoints: [
          ...currentForecasts.map((d) => ({ ...d, isCurrentWindow: false })),
          { t: 13, label: 'Jan (Depan)', actual: 0, forecast: nextForecast },
        ],
        currentPeriod: 13,
        windowSize,
        alpha,
        mae: steps[steps.length - 1].mae,
        rmse: steps[steps.length - 1].rmse,
        methodType,
        isTerminal: true,
      });
    } else {
      // Exponential Smoothing (SES)
      let stepCount = 1;
      let cumAbsErr = 0;
      let cumSqErr = 0;
      let evaluatedCount = 0;

      let prevForecast = rawData[0].actual;
      currentForecasts[0] = { ...currentForecasts[0], forecast: prevForecast };

      for (let t = 1; t < rawData.length; t++) {
        const actualPrev = rawData[t - 1].actual;
        const forecastVal = Number((alpha * actualPrev + (1 - alpha) * prevForecast).toFixed(1));
        const err = Number(Math.abs(rawData[t].actual - forecastVal).toFixed(1));

        cumAbsErr += err;
        cumSqErr += err * err;
        evaluatedCount++;

        const currentMae = Number((cumAbsErr / evaluatedCount).toFixed(2));
        const currentRmse = Number(Math.sqrt(cumSqErr / evaluatedCount).toFixed(2));

        currentForecasts = currentForecasts.map((pt, idx) => {
          if (idx === t) {
            return { ...pt, forecast: forecastVal, error: err };
          }
          return pt;
        });

        steps.push({
          stepIndex: stepCount++,
          title: `Periode ${rawData[t].label}: Penghalusan Eksponensial (α=${alpha})`,
          description: `Ramalan dihitung dengan formula ŷ = ${alpha} * ${actualPrev} + ${(1 - alpha).toFixed(
            2
          )} * ${prevForecast} = ${forecastVal}. Galat aktual = ${err}.`,
          highlightedLineNumber: 12,
          mathCalculations: {
            'Periode': rawData[t].label,
            'Aktual Terakhir y_(t-1)': actualPrev,
            'Ramalan Terakhir ŷ_(t-1)': prevForecast,
            'Hasil Ramalan ŷ_t': forecastVal,
            'Error Mutlak': err,
            'Kumulatif MAE': currentMae,
          },
          dataPoints: currentForecasts.map((d) => ({ ...d })),
          currentPeriod: t + 1,
          windowSize,
          alpha,
          mae: currentMae,
          rmse: currentRmse,
          methodType,
        });

        prevForecast = forecastVal;
      }
    }

    return steps;
  },
};
