import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface TokenWeight {
  term: string;
  tf: number;
  df: number;
  idf: number;
  tfidf: number;
  isHighlighted?: boolean;
}

export interface TFIDFDocument {
  id: number;
  text: string;
  tokens: string[];
}

export interface TFIDFStepState extends BaseStepState {
  documents: TFIDFDocument[];
  currentDocIndex: number;
  vocabulary: string[];
  weightsTable: TokenWeight[];
  activePhase: 'raw' | 'tokenization' | 'tf' | 'idf' | 'final';
}

export interface TFIDFParams {
  samplePreset: 'ai_tech' | 'custom';
  customTextA?: string;
  customTextB?: string;
  removeStopwords: boolean;
}

const STOPWORDS_ID = new Set([
  'dan',
  'di',
  'ke',
  'dari',
  'yang',
  'pada',
  'untuk',
  'ini',
  'itu',
  'dengan',
  'adalah',
  'sebagai',
]);

export const tfidfModule: AlgorithmModule<TFIDFParams, TFIDFStepState> = {
  id: 'tfidf',
  name: 'Tokenization & TF-IDF Vectorization',
  shortName: 'Tokenisasi & TF-IDF',
  domain: 'nlp',
  difficulty: 'beginner',
  estimatedTimeMinutes: 15,
  tagline: 'Transformasi teks alami menjadi representasi vektor numerik berbobot kepentingan kata.',

  history: {
    inventors: ['Karen Spärck Jones', 'Hans Peter Luhn'],
    year: 1972,
    institutionOrContext: 'University of Cambridge & IBM Research',
    backgroundContext:
      'Konsep frekuensi kata (Term Frequency) pertama kali diperkenalkan oleh Hans Peter Luhn di IBM pada tahun 1957. Namun, terobosan revolusioner terjadi pada tahun 1972 ketika ilmuwan komputer wanita legendaris asal Inggris, Karen Spärck Jones di Universitas Cambridge, merumuskan konsep Inverse Document Frequency (IDF). Ia membuktikan secara statistik bahwa kata yang sering muncul di semua dokumen (seperti "dan", "adalah") membawa informasi jauh lebih sedikit dibanding kata langka yang spesifik.',
    originalPaper: {
      title: 'A Statistical Interpretation of Term Specificity and Its Application in Retrieval',
      publishedIn: 'Journal of Documentation (Vol. 28, No. 1, pp. 11-21)',
      year: 1972,
    },
  },

  description: {
    overview:
      'TF-IDF (Term Frequency - Inverse Document Frequency) adalah metode statistik dasar dalam pemrosesan bahasa alami (NLP) dan temu balik informasi (Information Retrieval) untuk mengukur seberapa penting sebuah kata dalam suatu dokumen relatif terhadap sekumpulan korpus dokumen.',
    workflow: [
      {
        stepNumber: 1,
        title: 'Prapemrosesan & Tokenisasi (Tokenization)',
        description:
          'Kalimat dipecah menjadi unit-unit kata (token) individual, diubah menjadi huruf kecil (lowercasing), dan tanda baca dihilangkan.',
      },
      {
        stepNumber: 2,
        title: 'Penyaringan Stopwords (Opsional)',
        description:
          'Kata-kata penghubung umum yang tidak bermakna spesifik (seperti "dan", "di", "yang") disaring dari korpus.',
      },
      {
        stepNumber: 3,
        title: 'Perhitungan Frekuensi Istilah (Term Frequency - TF)',
        description:
          'Dihitung seberapa sering suatu kata muncul di dalam dokumen target tertentu: TF(t, d) = kemunculan kata t dalam d / total kata dalam d.',
      },
      {
        stepNumber: 4,
        title: 'Perhitungan Frekuensi Dokumen Terbalik (Inverse Document Frequency - IDF)',
        description:
          'Mengukur keunikan kata di seluruh korpus: IDF(t) = log(N / DF(t)), di mana N adalah jumlah dokumen dan DF adalah jumlah dokumen yang memuat kata tersebut.',
      },
      {
        stepNumber: 5,
        title: 'Pembobotan Akhir TF-IDF',
        description:
          'Nilai TF dikalikan dengan IDF. Kata yang sering muncul di dokumen ini namun langka di dokumen lain akan mendapat skor bobot tertinggi.',
      },
    ],
    howItWorks:
      'Formula matematisnya adalah: TF-IDF(t, d, D) = TF(t, d) * log(1 + N / (1 + DF(t))). Jika sebuah kata muncul sangat banyak di Dokumen A namun tidak ada di Dokumen B dan C, kata tersebut menjadi penanda identitas terkuat (kata kunci topik) bagi Dokumen A. Hasil akhir berupa vektor numerik yang siap dimasukkan ke algoritma pembelajaran mesin seperti Naive Bayes atau SVM.',
    realWorldUseCases: [
      'Mesin Pencari Informasi (Google Search generasi awal, Lucene, Elasticsearch)',
      'Ekstraksi Kata Kunci Otomatis dari Artikel Berita',
      'Penyaringan Spam Email (mendeteksi frasa spesifik penipuan/promo)',
      'Pengelompokan Dokumen Hukum dan Jurnal Ilmiah',
    ],
    advantages: [
      'Sederhana, transparan, dan tidak memerlukan pelatihan model mendalam (deep learning) yang mahal.',
      'Secara otomatis mengurangi pengaruh kata-kata umum tanpa harus membuat daftar stopword yang panjang.',
      'Menghasilkan representasi fitur teks yang mudah diinterpretasikan oleh manusia.',
    ],
    limitations: [
      'Mengabaikan urutan kata dan konteks semantik (mengasumsikan Bag-of-Words).',
      'Tidak dapat menangkap makna sinonim (misalnya "mobil" dan "kendaraan" dianggap 100% berbeda).',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'function Compute_TFIDF(corpus, N):', indent: 0 },
    { lineNumber: 2, code: 'tokenized_docs = [tokenize(doc) for doc in corpus]', indent: 1 },
    { lineNumber: 3, code: 'vocabulary = get_unique_terms(tokenized_docs)', indent: 1 },
    { lineNumber: 4, code: 'for each term in vocabulary:', indent: 1 },
    { lineNumber: 5, code: '  df[term] = count_docs_containing(term, tokenized_docs)', indent: 2 },
    { lineNumber: 6, code: '  idf[term] = log(N / df[term])', indent: 2 },
    { lineNumber: 7, code: 'tfidf_matrix = []', indent: 1 },
    { lineNumber: 8, code: 'for each doc in tokenized_docs:', indent: 1 },
    { lineNumber: 9, code: '  for each term in vocabulary:', indent: 2 },
    { lineNumber: 10, code: '    tf = count(term, doc) / len(doc)', indent: 3 },
    { lineNumber: 11, code: '    score = tf * idf[term]', indent: 3 },
    { lineNumber: 12, code: '    tfidf_matrix[doc][term] = score', indent: 3 },
    { lineNumber: 13, code: 'return tfidf_matrix', indent: 1 },
  ],

  quizzes: [
    {
      id: 'nlp-q1',
      question: 'Siapakah ilmuwan komputer pelopor konsep Inverse Document Frequency (IDF) pada tahun 1972?',
      options: ['Karen Spärck Jones', 'Ada Lovelace', 'Grace Hopper', 'Margaret Hamilton'],
      correctIndex: 0,
      explanation:
        'Karen Spärck Jones di Universitas Cambridge mempublikasikan makalah monumentalnya pada tahun 1972 yang menjadi dasar teknologi pencarian informasi dan NLP modern.',
    },
    {
      id: 'nlp-q2',
      question: 'Apa arti nilai IDF yang sangat rendah pada sebuah kata?',
      options: [
        'Kata tersebut sangat langka dan penting',
        'Kata tersebut muncul di hampir semua dokumen dalam korpus (kurang spesifik)',
        'Kata tersebut salah eja',
        'Kata tersebut hanya ada di dokumen pertama',
      ],
      correctIndex: 1,
      explanation:
        'Jika DF(t) mendekati total dokumen N, maka nilai N / DF(t) mendekati 1, sehingga log(1) bernilai 0 (artinya kata tersebut tidak memberikan pembeda informasi yang unik).',
    },
    {
      id: 'nlp-q3',
      question: 'Apa kelemahan utama dari representasi Bag-of-Words dan TF-IDF murni?',
      options: [
        'Hanya bisa dijalankan di komputer mainframe',
        'Mengabaikan urutan kata dan struktur tata bahasa (urutan kalimat hilang)',
        'Tidak bisa memproses angka',
        'Memerlukan miliaran data',
      ],
      correctIndex: 1,
      explanation:
        'TF-IDF hanya menghitung frekuensi kata individual tanpa memperhitungkan susunan kalimat, konteks pembicaraan, atau makna kata bersinonim.',
    },
  ],

  defaultParams: {
    samplePreset: 'ai_tech',
    removeStopwords: true,
  },

  generateSteps: (params: TFIDFParams): TFIDFStepState[] => {
    const { removeStopwords } = params;

    const rawCorpus = [
      { id: 1, text: 'Algoritma kecerdasan buatan memproses data dengan cepat' },
      { id: 2, text: 'Kecerdasan buatan dan algoritma pembelajaran mesin' },
      { id: 3, text: 'Robotika menggunakan sensor dan algoritma cerdas' },
    ];

    const cleanTokenize = (text: string): string[] => {
      const words = text
        .toLowerCase()
        .replace(/[^\w\s]/g, '')
        .split(/\s+/);
      if (!removeStopwords) return words;
      return words.filter((w) => !STOPWORDS_ID.has(w));
    };

    const tokenizedDocs: TFIDFDocument[] = rawCorpus.map((d) => ({
      ...d,
      tokens: cleanTokenize(d.text),
    }));

    // Build vocab
    const vocabSet = new Set<string>();
    tokenizedDocs.forEach((d) => d.tokens.forEach((t) => vocabSet.add(t)));
    const vocabulary = Array.from(vocabSet).sort();

    const N = tokenizedDocs.length;
    const steps: TFIDFStepState[] = [];

    // Step 0: Raw Corpus Overview
    steps.push({
      stepIndex: 0,
      title: 'Korpus Kalimat Mentah (3 Dokumen Input)',
      description: `Korpus terdiri dari 3 kalimat teks bertema komputasi. Bahasa alami memerlukan prapemrosesan agar dapat dimengerti oleh algoritma numerik.`,
      highlightedLineNumber: 1,
      mathCalculations: {
        'Jumlah Dokumen (N)': N,
        'Filter Stopword': removeStopwords ? 'Aktif (Bahasa Indonesia)' : 'Non-aktif',
        'Dokumen 1': `"${rawCorpus[0].text}"`,
        'Dokumen 2': `"${rawCorpus[1].text}"`,
        'Dokumen 3': `"${rawCorpus[2].text}"`,
      },
      documents: rawCorpus.map((d) => ({ id: d.id, text: d.text, tokens: [] })),
      currentDocIndex: 0,
      vocabulary: [],
      weightsTable: [],
      activePhase: 'raw',
    });

    // Step 1: Tokenization Phase
    steps.push({
      stepIndex: 1,
      title: 'Tahap Tokenisasi: Kalimat Dipecah Menjadi Token Kata',
      description: `Setiap kalimat diubah ke huruf kecil (lowercasing) dan dipecah menjadi token kata individual. Dihasilkan sebanyak ${vocabulary.length} kata unik dalam kosakata (vocabulary).`,
      highlightedLineNumber: 2,
      mathCalculations: {
        'Total Kosakata Unik': vocabulary.length,
        'Daftar Kosakata': vocabulary.join(', '),
      },
      documents: tokenizedDocs,
      currentDocIndex: 0,
      vocabulary,
      weightsTable: [],
      activePhase: 'tokenization',
    });

    // Step 2: Document Frequency (DF) & IDF Phase
    const dfMap: Record<string, number> = {};
    vocabulary.forEach((term) => {
      let count = 0;
      tokenizedDocs.forEach((doc) => {
        if (doc.tokens.includes(term)) count++;
      });
      dfMap[term] = count;
    });

    const idfMap: Record<string, number> = {};
    vocabulary.forEach((term) => {
      // idf formula: log10(N / DF)
      const ratio = N / dfMap[term];
      idfMap[term] = Number(Math.log10(ratio).toFixed(3));
    });

    const initialWeightsTable: TokenWeight[] = vocabulary.map((term) => ({
      term,
      tf: 0,
      df: dfMap[term],
      idf: idfMap[term],
      tfidf: 0,
    }));

    steps.push({
      stepIndex: 2,
      title: 'Perhitungan Document Frequency (DF) & Inverse Document Frequency (IDF)',
      description: `Kata "algoritma" muncul di semua ${N} dokumen (DF=3, IDF=0.00), sehingga dianggap kurang spesifik. Sebaliknya, kata "robotika" hanya muncul di 1 dokumen (DF=1, IDF=${idfMap['robotika']}), sehingga dinilai sebagai kata kunci unik.`,
      highlightedLineNumber: 6,
      mathCalculations: {
        'Rumus IDF': 'log10(Total Dokumen N / DF)',
        'Contoh "algoritma"': `DF=3 → log10(3/3) = 0.00 (Umum)`,
        'Contoh "robotika"': `DF=1 → log10(3/1) = ${idfMap['robotika']} (Spesifik)`,
        'Contoh "sensor"': `DF=1 → log10(3/1) = ${idfMap['sensor']} (Spesifik)`,
      },
      documents: tokenizedDocs,
      currentDocIndex: 0,
      vocabulary,
      weightsTable: initialWeightsTable,
      activePhase: 'idf',
    });

    // Step 3: TF-IDF for Document 1
    const doc1 = tokenizedDocs[0];
    const doc1Weights: TokenWeight[] = vocabulary.map((term) => {
      const occurrences = doc1.tokens.filter((t) => t === term).length;
      const tf = Number((occurrences / doc1.tokens.length).toFixed(3));
      const idf = idfMap[term];
      const tfidf = Number((tf * idf).toFixed(3));
      return {
        term,
        tf,
        df: dfMap[term],
        idf,
        tfidf,
        isHighlighted: occurrences > 0,
      };
    });

    steps.push({
      stepIndex: 3,
      title: 'Vektor Bobot TF-IDF untuk Dokumen 1',
      description: `Dokumen 1: "${doc1.text}". Kata dengan bobot tertinggi adalah kata yang sering muncul di sini namun langka di dokumen lain.`,
      highlightedLineNumber: 11,
      mathCalculations: {
        'Dokumen': `ID #1`,
        'Kata Unik Dokumen 1': doc1.tokens.join(', '),
        'Bobot Tertinggi': doc1Weights
          .filter((w) => w.tfidf > 0)
          .map((w) => `${w.term}: ${w.tfidf}`)
          .join(' | '),
      },
      documents: tokenizedDocs,
      currentDocIndex: 1,
      vocabulary,
      weightsTable: doc1Weights,
      activePhase: 'tf',
    });

    // Step 4: Final Matrix Overview
    steps.push({
      stepIndex: 4,
      title: 'Vektorisasi TF-IDF Selesai: Representasi Numerik Terbentuk',
      description: `Setiap kalimat kini telah berhasil dikonversi menjadi representasi vektor numerik berdimensi ${vocabulary.length} yang siap diproses oleh model klasifikasi atau pencarian kemiripan kosinus (Cosine Similarity).`,
      highlightedLineNumber: 13,
      mathCalculations: {
        'Status': 'VEKTORISASI SELESAI',
        'Dimensi Vektor': `${vocabulary.length} Fitur`,
        'Format Output': 'Matriks Sparse Numerik Float32',
      },
      documents: tokenizedDocs,
      currentDocIndex: 0,
      vocabulary,
      weightsTable: doc1Weights,
      activePhase: 'final',
      isTerminal: true,
    });

    return steps;
  },
};
