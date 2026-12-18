# PRD – Platform Simulasi Interaktif Algoritma Informatika

**Versi:** 1.0 (Draft)\
**Penyusun:** Yuda\
**Tanggal:** 14 Oktober 2026\
**Status:** Draft untuk review

---

## 1. Ringkasan Produk

**AlgoLab** (nama kerja) adalah website pembelajaran interaktif yang memvisualisasikan dan mensimulasikan algoritma di bidang informatika, dikelompokkan dalam lima domain utama, yaitu Pathfinding dan Algoritma Spasial serta empat domain berikut: **Forecasting**, **Natural Language Processing (NLP)**, **Data Mining**, dan **Machine Learning**. Setiap metode (misalnya Decision Tree, Naive Bayes, K-Means, ARIMA, TF-IDF) disajikan sebagai halaman simulasi tersendiri, di mana pengguna bisa mengubah parameter, mengganti dataset, dan melihat proses algoritma berjalan langkah demi langkah lewat animasi 2D, simulasi 3D, dan grafik interaktif.

**Pernyataan nilai:** *"Memahami algoritma dengan melihat dan memainkannya, bukan hanya membaca rumusnya."*

## 2. Latar Belakang dan Masalah

- Materi algoritma informatika umumnya diajarkan lewat teks, rumus, dan slide statis sehingga sulit dibayangkan alurnya.
- Visualisasi yang ada tersebar di banyak situs berbeda, berbahasa Inggris, dan tidak konsisten antar metode.
- Mahasiswa dan pemula sering menghafal rumus tanpa memahami intuisi di baliknya (misalnya mengapa Decision Tree memilih atribut tertentu, atau mengapa K-Means bisa terjebak di minimum lokal).
- Belum banyak platform berbahasa Indonesia yang menyatukan seluruh cabang (forecasting, NLP, data mining, ML) dalam satu pengalaman yang seragam.

## 3. Tujuan dan Metrik Keberhasilan

### 3.1 Tujuan Produk

1. Menyediakan satu tempat belajar untuk seluruh metode utama di lima domain.
2. Membuat konsep abstrak terlihat jelas melalui simulasi interaktif dan animasi.
3. Menyediakan pengalaman berbahasa Indonesia (dengan opsi Inggris) yang konsisten, cepat, dan menarik.
4. Mendukung belajar mandiri: tiap metode punya teori ringkas, simulasi, contoh kasus, dan kuis.

### 3.2 Metrik (KPI)

| Metrik | Target 3 bulan setelah rilis |
| --- | --- |
| Jumlah metode dengan simulasi lengkap | ≥ 36 |
| Rata-rata durasi sesi | ≥ 5 menit |
| Tingkat penyelesaian simulasi (menekan "Selesai"/run sampai akhir) | ≥ 50% |
| Skor Lighthouse (Performance, mobile) | ≥ 80 |
| Skor Lighthouse (Accessibility) | ≥ 90 |
| Skor kepuasan pengguna (survei singkat) | ≥ 4,2 / 5 |
| Error rate JavaScript pada produksi | < 1% sesi |

## 4. Target Pengguna (Persona)

**Persona 1 – Mahasiswa Informatika (Rina, 20 tahun)**\
Sedang mengambil mata kuliah Machine Learning dan Data Mining. Butuh memahami intuisi algoritma sebelum ujian dan tugas. Mengakses lewat laptop dan HP.

**Persona 2 – Pemula Otodidak (Budi, 25 tahun)**\
Bekerja di bidang non-IT, ingin pindah ke data science. Butuh penjelasan bertahap tanpa banyak istilah rumit.

**Persona 3 – Dosen/Pengajar (Bu Sari, 40 tahun)**\
Ingin memakai simulasi sebagai alat peraga di kelas dan membagikan link simulasi tertentu ke mahasiswa.

**Persona 4 – Praktisi (Andi, 28 tahun)**\
Sudah bekerja sebagai analis data, ingin menyegarkan pemahaman atau membandingkan beberapa algoritma pada dataset yang sama.

## 5. Ruang Lingkup

### 5.1 Dalam Lingkup (In Scope)

- Katalog metode dalam 5 domain (termasuk pathfinding dan algoritma spasial) beserta sub-cabangnya.
- Halaman simulasi interaktif per metode dengan kontrol parameter, dataset contoh, dan mode langkah-demi-langkah.
- Visualisasi 2D (grafik, graf, pohon) dan 3D (ruang fitur, jaringan saraf, embedding).
- Penjelasan teori ringkas, rumus, pseudocode, dan contoh kode.
- Kuis ringkas per metode dan indikator progres belajar.
- Upload dataset CSV sederhana (diproses di browser).
- Mode gelap/terang, responsif, dan dwibahasa (ID/EN).
- Pencarian, filter, dan peta jalan belajar (learning path).

### 5.2 Di Luar Lingkup (Out of Scope) untuk Rilis Awal

- Pelatihan model skala besar (deep learning berat, LLM) di server.
- Sertifikasi atau kursus berbayar.
- Forum komunitas penuh (cukup komentar/feedback sederhana).
- Aplikasi mobile native.

## 6. Taksonomi Metode (Katalog)

Berikut cakupan awal. Prioritas **P1** untuk MVP, **P2** untuk fase berikutnya, **P3** untuk pengembangan lanjutan.

### 6.1 Forecasting (Peramalan)

| Metode | Cabang/Kategori | Prioritas | Ide Simulasi |
| --- | --- | --- | --- |
| Moving Average (SMA, WMA) | Statistik klasik | P1 | Slider jendela, garis ramalan bergerak di atas data |
| Exponential Smoothing (SES, Holt, Holt-Winters) | Statistik klasik | P1 | Slider alpha/beta/gamma, lihat level, tren, musiman |
| Linear Regression Trend | Regresi | P1 | Tarik titik data, garis tren menyesuaikan |
| ARIMA / SARIMA | Time series | P2 | Atur p, d, q; lihat differencing dan residual |
| Prophet-style Decomposition | Dekomposisi | P2 | Pisahkan tren, musiman, hari libur |
| LSTM Forecasting | Deep learning | P3 | Animasi jendela waktu dan sel memori |

### 6.2 Natural Language Processing (NLP)

| Metode | Cabang/Kategori | Prioritas | Ide Simulasi |
| --- | --- | --- | --- |
| Tokenization, Stopword Removal | Preprocessing | P1 | Ketik kalimat, lihat token terpecah dengan animasi |
| Stemming dan Lemmatization | Preprocessing | P1 | Bandingkan hasil kata berimbuhan bahasa Indonesia dan Inggris |
| Bag of Words dan TF-IDF | Representasi teks | P1 | Matriks dokumen-kata yang terisi dinamis dan heatmap bobot |
| N-gram Language Model | Model bahasa | P2 | Prediksi kata berikutnya dengan probabilitas |
| Naive Bayes untuk Klasifikasi Teks | Klasifikasi | P1 | Analisis sentimen sederhana, tampilkan perhitungan probabilitas |
| Word2Vec / Word Embedding | Representasi | P2 | Ruang 3D kata, kata berdekatan = makna serupa |
| POS Tagging dan NER (HMM/Viterbi) | Sequence labeling | P3 | Jalur Viterbi bergambar |
| Attention dan Transformer | Deep learning | P3 | Heatmap attention antar kata |

### 6.3 Data Mining

| Metode | Cabang/Kategori | Prioritas | Ide Simulasi |
| --- | --- | --- | --- |
| K-Means | Clustering | P1 | Titik bergerak ke centroid, centroid berpindah tiap iterasi |
| Hierarchical Clustering | Clustering | P2 | Dendrogram terbentuk bertahap |
| DBSCAN | Clustering | P2 | Radius epsilon, titik inti, tepi, dan noise berwarna |
| Apriori | Association Rule | P1 | Pembentukan itemset, support/confidence dinamis |
| FP-Growth | Association Rule | P2 | Pohon FP tumbuh per transaksi |
| PCA | Reduksi dimensi | P2 | Rotasi 3D ke proyeksi 2D |
| Anomaly Detection (Isolation Forest) | Deteksi anomali | P3 | Pohon pemisah isolasi titik |

### 6.4 Machine Learning

| Metode | Cabang/Kategori | Prioritas | Ide Simulasi |
| --- | --- | --- | --- |
| Linear dan Logistic Regression | Supervised | P1 | Gradient descent di permukaan loss 3D |
| Decision Tree (ID3, C4.5, CART) | Supervised | P1 | Pohon tumbuh per split, hitung entropi/gini |
| Random Forest | Ensemble | P2 | Banyak pohon voting bersama |
| Naive Bayes | Supervised | P1 | Hitung prior, likelihood, posterior langkah demi langkah |
| K-Nearest Neighbors | Supervised | P1 | Klik titik baru, lihat tetangga terdekat dan voting |
| Support Vector Machine | Supervised | P2 | Margin dan support vector, kernel di ruang 3D |
| Neural Network (MLP) | Deep learning | P2 | Forward/backward propagation animasi, jaringan 3D |
| Gradient Boosting | Ensemble | P3 | Residual diperbaiki tiap pohon |
| Q-Learning | Reinforcement | P3 | Agen bergerak di grid, tabel Q terisi |

### 6.5 Metode Modern (Pembaruan Terkini)

Bagian ini melengkapi tabel 6.1 sampai 6.4 dengan metode yang kini banyak dipakai di riset dan industri. Bidang ini bergerak cepat, jadi katalog ditinjau ulang tiap 6 bulan; metode baru masuk lewat proses dan Definisi Selesai yang sama dengan metode lain.

| Metode | Domain | Prioritas | Ide Simulasi |
| --- | --- | --- | --- |
| Sampling Token LLM (temperature, top-k, top-p) | NLP | P1 | Slider temperature dan top-p mengubah distribusi probabilitas kata berikutnya secara langsung |
| Convolutional Neural Network (CNN) | Machine Learning | P1 | Filter bergeser di atas gambar, feature map muncul lapis demi lapis |
| Subword Tokenization (BPE, WordPiece) | NLP | P2 | Pasangan huruf yang sering muncul digabung bertahap sampai kosakata terbentuk |
| Self-Attention dan Transformer | NLP / ML | P2 | Klik satu kata, lihat bobot attention ke kata lain; bandingkan antar head |
| Vector Search dan Embedding (cosine similarity, HNSW) | NLP / Data Mining | P2 | Kueri jatuh di ruang 3D dan tetangga terdekat menyala; graf HNSW dijelajahi per lapisan |
| Retrieval-Augmented Generation (RAG) | NLP | P2 | Alur pertanyaan, pencarian dokumen, konteks, lalu jawaban; setiap tahap bisa diintip |
| XGBoost / LightGBM (histogram boosting) | Machine Learning | P2 | Pohon demi pohon memperbaiki residual, split memakai histogram bin |
| Explainable AI (SHAP, LIME) | Machine Learning | P2 | Kontribusi tiap fitur pada satu prediksi dalam grafik waterfall |
| UMAP dan t-SNE | Data Mining | P2 | Data berdimensi tinggi diproyeksikan ke 2D/3D; atur perplexity atau jumlah tetangga |
| HDBSCAN | Data Mining | P2 | Hierarki cluster berbasis kepadatan, pilih cluster yang paling stabil |
| PageRank dan Community Detection (Louvain) | Data Mining | P2 | Skor simpul membesar tiap iterasi, komunitas diberi warna |
| Conformal Prediction | Forecasting | P2 | Interval prediksi dengan jaminan cakupan; atur tingkat keyakinan |
| Fine-tuning Efisien (LoRA) | NLP / ML | P3 | Matriks bobot besar ditambah dua matriks rank kecil, tampilkan penghematan parameter |
| Mixture of Experts | Machine Learning | P3 | Router memilih expert yang aktif untuk tiap token |
| Vision Transformer (ViT) | Machine Learning | P3 | Gambar dipotong menjadi patch lalu diperlakukan seperti token |
| Autoencoder dan VAE | Machine Learning | P3 | Ruang laten 2D/3D yang bisa digeser untuk menghasilkan data baru |
| Diffusion Model | Machine Learning | P3 | Gambar sederhana diberi noise bertahap lalu dibersihkan kembali |
| GAN | Machine Learning | P3 | Generator dan diskriminator berlatih bergantian |
| Deep Reinforcement Learning (DQN, PPO) | Machine Learning | P3 | Agen belajar di lingkungan sederhana, kurva reward diperbarui |
| Graph Neural Network | ML / Data Mining | P3 | Pesan antar simpul berpindah per lapisan |
| Federated Learning | Machine Learning | P3 | Beberapa klien melatih secara lokal, server menggabungkan bobot |
| Autoencoder untuk Deteksi Anomali | Data Mining | P3 | Error rekonstruksi tinggi menandai anomali |
| Transformer untuk Time Series (PatchTST, TFT) dan N-BEATS | Forecasting | P3 | Deret waktu dipotong menjadi patch, attention antar-patch ditampilkan |
| Time Series Foundation Model (zero-shot) | Forecasting | P3 | Model terlatih dipakai tanpa training ulang, dibandingkan dengan ARIMA |

### 6.6 Pathfinding dan Algoritma Spasial (Domain Baru)

Domain kelima ini mencakup pencarian jalur, optimasi rute, dan komputasi geospasial. Cocok untuk simulasi karena prosesnya terlihat langsung di grid, graf, terrain 3D, dan peta nyata.

| Metode | Kategori | Prioritas | Ide Simulasi |
| --- | --- | --- | --- |
| BFS dan DFS | Pencarian graf dasar | P1 | Gelombang eksplorasi menyebar dari titik awal; bandingkan pola BFS dan DFS |
| Dijkstra | Jalur terpendek | P1 | Grid berbobot (rumput, lumpur, air), biaya kumulatif tampil sebagai heatmap |
| Greedy Best-First Search | Pencarian heuristik | P1 | Mengejar tujuan lurus-lurus, bisa terjebak jalan buntu |
| A\* (A-Star) | Pencarian heuristik | P1 | Open set, closed set, dan nilai g, h, f per sel; pilih jenis heuristik |
| Weighted A\* dan IDA\* | Pencarian heuristik | P2 | Slider bobot heuristik: kecepatan lawan optimalitas |
| Bidirectional Search | Pencarian graf | P2 | Dua gelombang dari awal dan tujuan bertemu di tengah |
| Bellman-Ford dan Floyd-Warshall | Jalur terpendek | P2 | Relaksasi sisi per iterasi; matriks jarak semua pasangan terisi bertahap |
| Jump Point Search | Optimasi grid | P2 | Lompatan antar sel kunci, bandingkan jumlah node dengan A\* |
| Theta\* (any-angle) | Jalur halus | P2 | Jalur tidak terpaku grid, garis lurus bebas arah |
| D\* Lite dan LPA\* | Replanning dinamis | P2 | Rintangan ditambah saat agen berjalan, rute dihitung ulang secara efisien |
| Prim dan Kruskal (MST) | Graf | P2 | Pohon rentang minimum terbangun sisi demi sisi; juga dipakai sebagai generator labirin |
| TSP: Nearest Neighbor, 2-opt, Simulated Annealing, Genetic Algorithm, Ant Colony | Optimasi rute | P2 | Titik kota dan rute yang membaik tiap iterasi, kurva panjang rute |
| Haversine, Geohash, H3, Quadtree | Spasial | P2 | Jarak di permukaan bola bumi; peta terbagi menjadi sel indeks |
| K-D Tree dan R-Tree | Indeks spasial | P2 | Pencarian tetangga terdekat dengan pemangkasan area |
| Convex Hull (Graham, Jarvis), Voronoi, Delaunay | Geometri komputasi | P2 | Titik ditambahkan, hull atau diagram terbentuk langsung |
| Isochrone / Service Area | Analisis jaringan | P2 | Area yang terjangkau dalam N menit dari satu titik |
| HPA\*, Navigation Mesh, Flow Field | Game dan multi-agen | P3 | Banyak agen mengikuti medan vektor menuju tujuan |
| Contraction Hierarchies dan ALT | Routing skala besar | P3 | Jalan pintas antar simpul penting membuat kueri jauh lebih cepat |
| RRT, RRT\*, PRM | Motion planning | P3 | Pohon acak tumbuh menghindari rintangan 2D atau 3D |
| Cooperative A\* dan CBS | Multi-agent pathfinding | P3 | Beberapa agen saling menghindari tabrakan |
| VRP (Clarke-Wright Savings) | Logistik | P3 | Beberapa kendaraan dengan kapasitas, rute digabung berdasarkan penghematan |
| Map Matching (HMM) | Lokasi GPS | P3 | Jejak GPS yang berisik menempel ke jaringan jalan |

**Catatan:** untuk peta nyata, data jalan berasal dari OpenStreetMap (lisensi ODbL, atribusi wajib) dan dipra-proses menjadi graf kecil per kota agar tetap ringan di browser.

## 7. Pengalaman Pengguna (UX)

### 7.1 Alur Utama

1. **Landing page:** hero animasi, penjelasan singkat, empat kartu domain.
2. **Halaman domain:** daftar metode dengan filter tingkat kesulitan dan tag.
3. **Halaman metode:** teori ringkas → simulasi → latihan/kuis → bacaan lanjutan.
4. **Playground:** mode bebas untuk upload dataset dan membandingkan metode.
5. **Learning path:** jalur terkurasi (misalnya "Dasar Klasifikasi": KNN → Naive Bayes → Decision Tree → Random Forest).

### 7.2 Struktur Halaman Simulasi (Template Seragam)

Semua halaman metode memakai pola yang sama agar terstruktur, mudah dipelajari, dan mendalam:

1. **Header:** nama metode, domain, tingkat kesulitan, estimasi waktu belajar.
2. **Intuisi ("Ide Besarnya"):** 2–3 kalimat plus ilustrasi analogi pengantar yang mudah dipahami.
3. **Profil, Sejarah & Tokoh Penemu (Deskripsi Asal-Usul):**
   - **Tokoh Penemu / Pengembang:** siapa ilmuwan/peneliti yang menemukannya dan tahun pertama kali dipublikasikan (contoh: *Peter Hart, Nils Nilsson, dan Bertram Raphael pada tahun 1968* untuk A\*).
   - **Latar Belakang & Sejarah Masalah:** konteks permasalahan ilmiah apa yang melatarbelakangi penemuan metode ini (misalnya keterbatasan Dijkstra dalam eksplorasi graf buta tanpa panduan heuristik pada robot Shakey).
   - **Makalah / Literatur Rujukan Awal:** sitasi karya ilmiah orisinal tempat algoritma pertama kali diperkenalkan.
4. **Deskripsi Rinci Alur & Cara Kerja (Workflow & Mechanism):**
   - **Alur Konseptual Menyeluruh:** narasi terstruktur alur kerja dari input diterima, tahapan transformasi data, hingga menghasilkan output akhir.
   - **Mekanisme Cara Kerja Langkah-demi-Langkah:** uraian deskriptif sistematis per fase (inisialisasi, evaluasi fungsi objektif/jarak/split, kriteria terminasi).
5. **Kanvas Simulasi Interaktif:** area utama visualisasi 2D/3D (responsif, jelas, dengan legenda dan koordinat/label status).
6. **Panel Kontrol:** parameter (slider, dropdown), pilihan dataset preset, tombol Play, Pause, Step Next/Prev, Reset, dan pengatur kecepatan.
7. **Panel Penjelasan Langkah (Dynamic Step Inspector):** teks dinamis berbasis narasi lugas yang berubah sinkron dengan langkah algoritma, disertai rincian angka perhitungan matematis live.
8. **Rumus Matematis (KaTeX) dan Pseudocode Sinkron:** rumus formal yang dapat dibuka/tutup, serta blok pseudocode dengan penyorot baris aktif yang menyala saat simulasi melangkah.
9. **Kelebihan, Kekurangan, dan Kapan Harus Dipakai:** panduan praktis komparasi di dunia nyata.
10. **Kuis Singkat Evaluasi (3–5 soal):** uji pemahaman konsep setelah mencoba simulasi.
11. **Metode Terkait:** tautan navigasi ke algoritma serumpun.

### 7.3 Prinsip Desain

- **Progressive disclosure:** tampilkan hal sederhana dulu, detail matematika bisa dibuka.
- **Satu halaman = satu konsep.**
- **Animasi bermakna:** animasi harus menjelaskan, bukan sekadar hiasan.
- **Konsistensi warna:** warna yang sama untuk kelas/cluster di semua simulasi.
- **Aksesibilitas:** kontras cukup, navigasi keyboard, opsi "kurangi animasi" (prefers-reduced-motion), deskripsi teks untuk visual penting.

## 8. Kebutuhan Fungsional

### 8.1 Katalog dan Navigasi

| ID | Kebutuhan | Prioritas |
| --- | --- | --- |
| FR-01 | Pengguna dapat menelusuri metode berdasarkan domain dan cabang | P1 |
| FR-02 | Pencarian metode dengan saran otomatis | P1 |
| FR-03 | Filter berdasarkan tingkat kesulitan dan tipe (supervised, unsupervised, dll.) | P2 |
| FR-04 | Learning path terkurasi dengan indikator progres | P2 |

### 8.2 Simulasi

| ID | Kebutuhan | Prioritas |
| --- | --- | --- |
| FR-10 | Setiap metode memiliki simulasi dengan kontrol Play, Pause, Step, Reset | P1 |
| FR-11 | Parameter utama dapat diubah real-time (misalnya k pada KNN, max depth pada Decision Tree) | P1 |
| FR-12 | Tersedia minimal 3 dataset contoh per domain (misalnya Iris, Titanic mini, penjualan bulanan, ulasan produk) | P1 |
| FR-13 | Mode "langkah demi langkah" dengan penjelasan teks dan angka perhitungan | P1 |
| FR-14 | Simulasi 3D yang dapat diputar, di-zoom, dan di-pan pada metode yang relevan | P1 |
| FR-15 | Upload dataset CSV (maksimal 5 MB) dengan pemilihan kolom fitur dan target | P2 |
| FR-16 | Perbandingan dua metode berdampingan pada dataset yang sama | P3 |
| FR-17 | Bagikan konfigurasi simulasi lewat URL (parameter tersimpan di query string) | P2 |
| FR-18 | Ekspor hasil simulasi sebagai gambar (PNG) atau data (CSV/JSON) | P3 |

### 8.3 Konten dan Pembelajaran

| ID | Kebutuhan | Prioritas |
| --- | --- | --- |
| FR-20 | Teori ringkas, rumus (render LaTeX), dan pseudocode ter-highlight per metode | P1 |
| FR-20A | Profil Sejarah & Tokoh Penemu: informasi terperinci mengenai siapa penemunya, tahun penemuan, konteks latar belakang ilmiah, dan rujukan makalah awal | P1 |
| FR-20B | Deskripsi Rinci Alur & Cara Kerja: penjelasan deskriptif menyeluruh alur data dan mekanisme algoritma bekerja dari input hingga hasil akhir | P1 |
| FR-21 | Kuis pilihan ganda dengan penjelasan jawaban | P2 |
| FR-22 | Glosarium istilah dengan tooltip di dalam teks | P2 |
| FR-23 | Contoh kode Python/JavaScript yang dapat disalin | P2 |

### 8.4 Akun dan Personalisasi (Opsional untuk MVP)

| ID | Kebutuhan | Prioritas |
| --- | --- | --- |
| FR-30 | Mode gelap/terang dan pilihan bahasa ID/EN | P1 |
| FR-31 | Login (Google/email) untuk menyimpan progres dan bookmark | P3 |
| FR-32 | Riwayat kuis dan lencana pencapaian | P3 |

### 8.5 Simulasi Pathfinding dan Spasial

| ID | Kebutuhan | Prioritas |
| --- | --- | --- |
| FR-40 | Editor grid interaktif: gambar tembok, ubah bobot sel, seret titik awal dan tujuan | P1 |
| FR-41 | Pilihan algoritma dan fungsi heuristik (Manhattan, Euclidean, Chebyshev, Octile) serta gerak 4 atau 8 arah | P1 |
| FR-42 | Visualisasi open set, closed set, dan jalur akhir, dengan nilai g, h, f per sel saat kursor diarahkan | P1 |
| FR-43 | Mode perbandingan berdampingan (misalnya A\*, Dijkstra, Greedy) pada peta yang sama, dengan metrik node dieksplorasi, panjang jalur, dan waktu hitung | P2 |
| FR-44 | Rintangan dinamis: pengguna menambah tembok saat agen berjalan dan rute dihitung ulang | P2 |
| FR-45 | Generator labirin (DFS, Prim, Kruskal) dan koleksi peta contoh | P2 |
| FR-46 | Terrain 3D berbasis heightmap, biaya jalur bergantung kemiringan | P2 |
| FR-47 | Mode peta nyata: pilih dua titik di peta lalu jalankan algoritma pada graf jalan | P3 |
| FR-48 | Skenario TSP dan VRP: tempatkan titik, jalankan beberapa metaheuristik, bandingkan panjang rute | P3 |

## 9. Kebutuhan Non-Fungsional

| Kategori | Kebutuhan |
| --- | --- |
| **Performa** | LCP < 2,5 detik pada jaringan 4G; simulasi berjalan ≥ 30 FPS pada laptop kelas menengah; code-splitting per halaman simulasi |
| **Kompatibilitas** | Chrome, Edge, Firefox, Safari (2 versi terakhir); layar 360 px sampai 4K |
| **Fallback 3D** | Jika WebGL tidak tersedia atau perangkat lemah, tampilkan versi 2D otomatis |
| **Aksesibilitas** | Mengikuti WCAG 2.1 AA; dukungan keyboard; prefers-reduced-motion |
| **SEO** | Server-side rendering/static generation untuk konten teori; meta tag dan Open Graph per metode |
| **Keamanan** | Dataset upload diproses di sisi klien; validasi tipe dan ukuran file; sanitasi input; HTTPS; header keamanan (CSP) |
| **Privasi** | Tanpa pengumpulan data pribadi pada mode tamu; analitik anonim |
| **Skalabilitas** | Konten statis di CDN; tidak bergantung server untuk perhitungan umum |
| **Maintainability** | Arsitektur modular: tambah metode baru cukup dengan menambah modul simulasi + file konten |

## 10. Rekomendasi Teknologi

Framer Motion pilihan yang bagus untuk **animasi antarmuka** (transisi halaman, kartu, panel, scroll reveal). Namun untuk simulasi algoritma dan 3D, sebaiknya dikombinasikan dengan pustaka yang memang dirancang untuk itu. Pembagian tugasnya:

| Lapisan | Rekomendasi | Alasan |
| --- | --- | --- |
| **Framework** | **Next.js (App Router) + TypeScript** | SSR/SSG untuk SEO, routing per metode, ekosistem React yang luas, cocok dengan Framer Motion |
| **Styling** | **Tailwind CSS** + **shadcn/ui** | Cepat, konsisten, mudah membuat dark mode dan responsif |
| **Animasi UI** | **Framer Motion** (paket `motion`) | Transisi halaman, layout animation, gesture, scroll-triggered animation |
| **Simulasi 3D** | **Three.js via React Three Fiber (R3F) + drei** | Standar untuk 3D di React; orbit control, teks 3D, instancing untuk ribuan titik |
| **Animasi 3D tingkat lanjut** | **@react-spring/three** atau GSAP (opsional) | Animasi objek 3D yang halus |
| **Visualisasi 2D/Grafik** | **D3.js** (perhitungan skala/layout) + **Visx** atau **Recharts**; **Canvas/SVG** | Kontrol penuh atas grafik, dendrogram, pohon, heatmap |
| **Visualisasi data besar** | **Canvas 2D / WebGL (regl atau deck.gl)** | Performa untuk ribuan titik |
| **Komputasi ML di browser** | **TensorFlow.js** atau **ml-js** (ml-kmeans, ml-regression, dll.); sebagian algoritma ditulis sendiri agar langkah bisa di-animasikan | Algoritma custom diperlukan untuk menampilkan setiap langkah |
| **Komputasi berat** | **Web Workers** (Comlink), opsi **WebAssembly/Pyodide** | Menjaga UI tetap responsif |
| **State management** | **Zustand** | Ringan untuk state simulasi (parameter, langkah, kecepatan) |
| **Konten** | **MDX** + **KaTeX** | Teori dan rumus ditulis sebagai file Markdown yang bisa memuat komponen interaktif |
| **Kuis & data dinamis** | **Supabase (PostgreSQL)** atau JSON statis untuk MVP | Menyimpan progres jika login diaktifkan |
| **Backend opsional** | **Flask (Python) + MySQL** | Bila ingin memakai stack yang sudah Anda kuasai: untuk API kuis, akun, atau komputasi ML berat dengan scikit-learn |
| **i18n** | **next-intl** | Dwibahasa ID/EN |
| **Pengujian** | Vitest, Testing Library, Playwright | Unit test algoritma, uji komponen, uji end-to-end |
| **Deploy** | **Vercel** (frontend) + CDN; Railway/Render untuk Flask bila dipakai | Deploy mudah dengan preview per branch |
| **Analitik** | Plausible atau Umami | Ramah privasi |

### 10.1 Catatan Keputusan Penting

- **Hitung di browser vs server:** Mayoritas algoritma edukatif (KNN, K-Means, Decision Tree, Naive Bayes, TF-IDF) ringan, sehingga dihitung di browser. Ini membuat simulasi instan, murah, dan bisa berjalan offline. Backend Flask hanya diperlukan untuk fitur akun, kuis tersimpan, atau model berat.
- **Algoritma ditulis sebagai "generator langkah":** Setiap algoritma mengembalikan urutan *snapshot state* per langkah. Ini memudahkan fitur Play/Pause/Step/Rewind dan sinkronisasi dengan pseudocode.
- **Framer Motion bukan mesin simulasi:** Gunakan untuk transisi antarmuka dan elemen UI. Untuk animasi berbasis data (titik berpindah, node pohon tumbuh), render dengan Canvas/SVG/R3F yang digerakkan oleh state langkah.
- **Pertimbangkan Python di browser (Pyodide)** hanya untuk fitur lanjutan (misalnya ARIMA dengan statsmodels), karena ukuran unduhan besar.

### 10.2 Tambahan Teknologi untuk Metode Modern, Pathfinding, dan Peta

| Kebutuhan | Rekomendasi | Alasan |
| --- | --- | --- |
| Peta nyata | **MapLibre GL JS** (open-source) dengan tile dari penyedia yang mengizinkan traffic produksi | Peta vektor yang bisa dikustomisasi dan digabung dengan lapisan 3D; server tile OSM publik tidak untuk trafik produksi |
| Data jalan | **OpenStreetMap** (via Overpass API atau ekstrak GeoJSON) dipra-proses menjadi graf per kota | Gratis; wajib mencantumkan atribusi ODbL |
| Komputasi geospasial | **Turf.js** | Jarak, buffer, convex hull, Voronoi langsung di browser |
| Rute di atas peta 3D | **deck.gl** (layer Path/Trips/Arc) | Animasi rute dan ribuan titik dengan performa tinggi |
| Struktur graf | **graphology** atau implementasi custom | Dasar untuk Dijkstra, PageRank, Louvain, MST |
| Heap/prioritas | Binary heap custom di Web Worker | A\* dan Dijkstra pada grid besar tetap responsif |
| Demo model modern di browser | **Transformers.js** atau **ONNX Runtime Web** dengan akselerasi **WebGPU** | Menjalankan model kecil (embedding, attention) tanpa server |
| Fallback tanpa WebGPU | WebAssembly atau model tiruan yang sudah dihitung dan disimpan | Simulasi tetap jalan di perangkat lama |

**Prinsip:** simulasi model modern (LLM, diffusion, attention) memakai model mini atau data pra-hitung untuk tujuan edukasi, bukan menjalankan model produksi, agar tetap ringan dan dapat diprediksi.

### 10.3 Arah Desain dan Teknologi Visual

Tujuannya tampilan yang memukau di landing page dan transisi, tetapi tetap berfungsi sebagai alat belajar di halaman simulasi. Aturan utamanya: efek mewah boleh di pintu masuk, sedangkan di dalam simulasi setiap animasi harus menjelaskan sesuatu.

| Peran | Teknologi | Dipakai untuk |
| --- | --- | --- |
| Dunia 3D | **React Three Fiber + drei** | Ruang fitur, neural network, terrain pathfinding |
| Efek sinematik | **@react-three/postprocessing** (bloom, depth of field, vignette) | Cahaya neon pada neuron, jalur A\*, dan centroid |
| Efek khusus | **Shader GLSL kustom** | Partikel, gradien bergerak, aliran gradien di jaringan saraf |
| Objek 3D hero | **Spline** (opsional) | Visual landing page tanpa menulis kode 3D |
| Animasi UI | **Framer Motion** | Transisi halaman, layout animation, hover kartu, panel langkah |
| Animasi scroll | **GSAP + ScrollTrigger** | Cerita di landing page: titik data berubah menjadi cluster saat digulir |
| Smooth scroll | **Lenis** | Gulir halus yang dipadukan dengan GSAP atau Framer Motion |
| Ilustrasi animasi | **Rive** atau **Lottie** | Maskot, ikon domain, loading, tanpa membebani halaman |
| Perpindahan halaman | **View Transitions API** | Transisi antar halaman yang mulus dengan kode minimal |
| Komponen "wow" | **Magic UI** atau **Aceternity UI** | Bento grid, spotlight, border bercahaya, teks beranimasi |
| Dasar komponen | **shadcn/ui + Tailwind CSS** | Konsistensi dan kemudahan kustomisasi |
| Grafik data | **D3.js**, **deck.gl**, Canvas/WebGL | Grafik custom dan ribuan titik tanpa lag |

#### Gaya Visual

- **Tema:** dark mode dengan aksen neon sebagai tampilan utama, light mode sebagai pilihan.
- **Warna per domain:** Forecasting biru, NLP ungu, Data Mining teal, Machine Learning oranye, Pathfinding dan Spasial merah magenta; warna kelas dan cluster konsisten di semua simulasi.
- **Tipografi:** Plus Jakarta Sans atau Space Grotesk untuk antarmuka, JetBrains Mono untuk kode dan angka perhitungan.
- **Panel kontrol:** glassmorphism ringan dan grid halus bergaya laboratorium.
- **Mikro-interaksi:** kartu terangkat saat hover, penanda langkah aktif bergeser halus, dan konfeti kecil saat kuis selesai.
- **Suara dan haptic (opsional, nanti):** klik lembut saat langkah algoritma maju, selalu bisa dimatikan.

#### Layar Unggulan (Showcase)

Tiga simulasi dibuat dengan kualitas visual tertinggi sebagai etalase dan bahan promosi:

1. **Neural Network 3D:** neuron bercahaya, forward pass mengalir ke kanan, backward pass ke kiri.
2. **K-Means 3D:** titik berwarna, centroid berpindah dengan efek jejak cahaya.
3. **A\* di terrain 3D:** gelombang eksplorasi menyebar di atas heightmap dan jalur akhir menyala.

#### Batas Performa dan Aksesibilitas

| Aturan | Ketentuan |
| --- | --- |
| Dynamic import | Three.js, post-processing, dan GSAP dimuat hanya di halaman yang membutuhkan |
| Perangkat lemah | Post-processing dan partikel dimatikan otomatis; jumlah titik dibatasi; fallback ke 2D |
| Kurangi animasi | Mengikuti `prefers-reduced-motion`, ditambah tombol di pengaturan |
| Frame rate | Target 30 FPS atau lebih di laptop kelas menengah |
| Kontras | Teks dan kontrol memenuhi WCAG AA, termasuk di dark mode dengan efek neon |
| Fokus materi | Efek dekoratif tidak boleh menutupi grafik, label, atau angka penjelasan |

#### Urutan Pengerjaan Visual

1. Fondasi: Next.js, Tailwind, shadcn/ui, design token (warna, tipografi, spasi).
2. Landing page: Framer Motion, Magic UI, Lenis, GSAP ScrollTrigger.
3. Simulasi unggulan: R3F dengan bloom dan shader untuk tiga layar showcase.
4. Penyempurnaan: Rive atau Lottie, View Transitions, audit performa dan aksesibilitas.

## 11. Arsitektur Sistem

### 11.1 Gambaran Umum

```
[Browser]
 ├─ Next.js (UI, routing, MDX)
 │   ├─ Framer Motion  → transisi & interaksi UI
 │   ├─ R3F / Three.js → simulasi 3D
 │   ├─ D3 / Canvas    → simulasi 2D & grafik
 │   └─ Zustand        → state simulasi
 ├─ Web Worker
 │   └─ Mesin algoritma (generator langkah, TF.js / ml-js / kode custom)
 └─ (opsional) API → Flask + MySQL / Supabase (akun, kuis, progres)
```

### 11.2 Pola Modul Algoritma

Setiap metode mengikuti kontrak yang sama:

```ts
interface AlgorithmModule<P, S> {
  id: string;                    // "a-star" atau "decision-tree"
  name: string;                  // "A* (A-Star) Pathfinding"
  domain: "pathfinding" | "forecasting" | "nlp" | "data-mining" | "ml";
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedTimeMinutes: number;

  // Metadata Sejarah & Penemu
  history: {
    inventors: string[];         // ["Peter Hart", "Nils Nilsson", "Bertram Raphael"]
    year: number;                // 1968
    backgroundContext: string;   // Latar belakang masalah penemuan (e.g. Robot Shakey, navigasi efisien)
    originalPaper?: {
      title: string;             // "A Formal Basis for the Heuristic Determination of Minimum Cost Paths"
      publishedIn?: string;      // IEEE Transactions on Systems Science and Cybernetics
      year?: number;
    };
  };

  // Uraian Deskriptif Alur & Cara Kerja
  description: {
    overview: string;            // Ringkasan konsep utama & intuisi
    workflow: string[];          // Alur langkah demi langkah dari input hingga output
    howItWorks: string;          // Mekanisme detail teknis cara kerja algoritma
  };

  defaultParams: P;
  datasets: Dataset[];
  run(params: P, data: Dataset): Generator<S> | S[]; // snapshot urutan langkah
  explain(state: S): StepExplanation;               // teks & angka langkah
  pseudocodeLine(state: S): number;                 // baris aktif ter-highlight
  Visualizer: React.ComponentType<{ state: S }>;
}
```

Dengan kontrak ini, menambah metode baru berarti menambah satu folder modul tanpa mengubah kerangka aplikasi.

### 11.3 Struktur Folder yang Disarankan

```
/app
  /[locale]
    /page.tsx                     # landing
    /[domain]/page.tsx            # daftar metode per domain
    /[domain]/[method]/page.tsx   # halaman simulasi
    /playground/page.tsx
/components
  /ui                             # shadcn/ui
  /simulation                     # kontrol, timeline, panel langkah
  /visualizers                    # 2D & 3D umum (scatter, tree, heatmap)
/lib
  /algorithms
    /forecasting  /nlp  /data-mining  /ml
  /datasets
  /workers
/content
  /id  /en                        # MDX teori per metode
/store                            # Zustand
/tests
```

## 12. Model Data (Jika Memakai Database)

| Tabel | Kolom Utama |
| --- | --- |
| `users` | id, email, nama, bahasa\_pilihan, created\_at |
| `methods` | id, slug, domain, kategori, tingkat\_kesulitan, status\_publikasi |
| `quizzes` | id, method\_id, pertanyaan, opsi (JSON), jawaban\_benar, penjelasan |
| `quiz_attempts` | id, user\_id, quiz\_id, jawaban, benar, created\_at |
| `progress` | id, user\_id, method\_id, status (belum/mulai/selesai), updated\_at |
| `bookmarks` | id, user\_id, method\_id |
| `feedback` | id, method\_id, rating, komentar, created\_at |

Untuk MVP tanpa login, seluruh konten dan kuis dapat berupa file JSON/MDX statis.

## 13. Spesifikasi Contoh Simulasi

### 13.1 Decision Tree (Machine Learning)

- **Dataset:** Iris, Titanic mini, "Bermain Tenis".
- **Kontrol:** kriteria (Entropy/Gini), max depth, min samples split, tombol Step.
- **Visual:** (kiri) scatter plot 2D dengan garis pemisah yang muncul tiap split; (kanan) pohon yang tumbuh dengan animasi Framer Motion.
- **Panel langkah:** "Atribut *Petal Length* dipilih karena Information Gain tertinggi = 0,92" beserta tabel perhitungan semua kandidat atribut.
- **Mode 3D:** tiga fitur sebagai sumbu, bidang pemisah muncul sebagai pelat transparan.
- **Hasil:** akurasi, confusion matrix, ketebalan cabang proporsional dengan jumlah sampel.

### 13.2 K-Means (Data Mining)

- **Kontrol:** jumlah cluster k, metode inisialisasi (acak/k-means++), kecepatan.
- **Visual:** titik berwarna sesuai cluster; centroid bergerak halus tiap iterasi; garis tipis dari titik ke centroid.
- **Panel:** nilai inersia per iterasi (grafik garis), grafik Elbow untuk memilih k.
- **Interaksi:** klik untuk menambah titik, seret centroid manual.

### 13.3 Naive Bayes (NLP/ML)

- **Input:** pengguna mengetik kalimat ulasan.
- **Visual:** kalimat dipecah menjadi token, tiap token menarik batang probabilitas ke kelas "positif" atau "negatif".
- **Panel:** perhitungan prior, likelihood, Laplace smoothing, dan posterior; bar hasil akhir.

### 13.4 Moving Average & Exponential Smoothing (Forecasting)

- **Kontrol:** ukuran jendela atau alpha, horizon ramalan.
- **Visual:** garis data asli, garis halus, area prediksi dengan interval kepercayaan.
- **Panel:** metrik MAE, RMSE, MAPE yang diperbarui real-time saat slider digeser.

### 13.5 Neural Network (MLP, 3D)

- **Visual 3D:** lapisan sebagai bidang, neuron sebagai bola, bobot sebagai garis dengan ketebalan/warna sesuai nilai.
- **Animasi:** forward pass (cahaya mengalir ke kanan), backward pass (gradien mengalir ke kiri).
- **Panel:** kurva loss dan akurasi; pengguna dapat menambah/menghapus layer.

### 13.6 A\* Pathfinding (Pathfinding dan Spasial)

- **Kontrol:** pilih heuristik (Manhattan, Euclidean, Octile), bobot heuristik, gerak 4 atau 8 arah, kecepatan; tombol Step, Play, Reset; editor tembok dan bobot sel.
- **Visual:** grid dengan titik awal dan tujuan yang bisa diseret; open set berwarna hijau, closed set biru, jalur akhir kuning; kursor pada sel menampilkan nilai g, h, dan f.
- **Panel langkah:** "Sel (7,4) dipilih karena f terkecil di open set = 9,4", lengkap dengan antrean prioritas yang bergerak.
- **Formula:**

```latex
f(n) = g(n) + h(n)
```

- **Perbandingan:** jalankan A\*, Dijkstra, dan Greedy pada peta yang sama; tampilkan jumlah node dieksplorasi, panjang jalur, dan waktu hitung.
- **Mode 3D:** terrain dari heightmap; biaya langkah naik pada lereng curam dan jalur melengkung mengikuti kontur.
- **Mode peta nyata (P3):** dua titik dipilih di peta, rute dihitung pada graf jalan dan digambar dengan animasi.

## 14. Rencana Rilis (Roadmap)

| Fase | Durasi | Cakupan | Output |
| --- | --- | --- | --- |
| **Fase 0 – Persiapan** | 1–2 minggu | Riset konten, finalisasi taksonomi, wireframe, design system (warna, tipografi, komponen) | Dokumen desain, prototipe Figma |
| **Fase 1 – Fondasi** | 2–3 minggu | Setup Next.js, Tailwind, Framer Motion, i18n, landing page, template halaman metode, kerangka kontrol simulasi, kontrak AlgorithmModule | Kerangka aplikasi siap pakai |
| **Fase 2 – MVP** | 4–6 minggu | Metode P1 (±20 metode, termasuk 5 metode pathfinding): SMA, Exp. Smoothing, Linear Regression, Tokenization, Stemming, TF-IDF, Naive Bayes, K-Means, Apriori, Logistic Regression, Decision Tree, KNN, dll.; 3 simulasi 3D | Rilis beta publik |
| **Fase 3 – Pendalaman** | 4–6 minggu | Metode P2 (ARIMA, DBSCAN, PCA, Random Forest, SVM, MLP, Word2Vec); kuis; upload CSV; share via URL; learning path | Rilis v1.0 |
| **Fase 4 – Pengayaan** | Berkelanjutan | Metode P3, perbandingan metode, login dan progres, ekspor, kontribusi komunitas | v1.x |

**Penyesuaian roadmap setelah penambahan katalog:** lima metode pathfinding P1 (BFS, DFS, Dijkstra, Greedy Best-First, A\*) masuk Fase 2 karena ringan dihitung dan sangat visual. Sampling token LLM dan CNN juga P1 di Fase 2. Metode modern dan spasial P2 masuk Fase 3, P3 masuk Fase 4. Katalog ditinjau ulang tiap 6 bulan.

**Definisi Selesai (Definition of Done) per metode:**

1. Simulasi berjalan interaktif dengan kontrol Play, Pause, Step Next/Prev, Reset, dan Timeline Scrubbing.
2. Minimal satu visualisasi 2D interaktif (lengkap dengan label koordinat, legenda, dan status); visual 3D bila relevan.
3. Konten edukasi lengkap berbahasa Indonesia:
   - Profil Sejarah & Tokoh Penemu (siapa penemu, tahun rilis, dan latar belakang ilmiah).
   - Deskripsi Rinci Alur & Mekanisme Cara Kerja (penjelasan konseptual dan teknis dari input hingga output).
   - Teori ringkas, rumus matematis (KaTeX), dan pseudocode sinkron ter-highlight.
4. Minimal 3 soal kuis evaluasi pemahaman.
5. Unit test untuk algoritma (hasil dibandingkan dengan pustaka referensi, misalnya scikit-learn).
6. Lolos pemeriksaan aksesibilitas dan performa dasar.
7. Responsif di mobile.

## 15. User Stories Utama

| ID | Sebagai... | Saya ingin... | Agar... |
| --- | --- | --- | --- |
| US-01 | Mahasiswa | menggeser nilai k pada KNN dan melihat batas keputusan berubah | memahami pengaruh k terhadap overfitting |
| US-02 | Pemula | menekan tombol Step pada Decision Tree | melihat alasan setiap pemilihan atribut |
| US-03 | Mahasiswa | mengetik kalimat dan melihat hasil tokenisasi, stemming, dan TF-IDF | memahami tahapan preprocessing teks |
| US-04 | Dosen | membagikan link simulasi dengan parameter tertentu | dipakai langsung sebagai alat peraga di kelas |
| US-05 | Praktisi | meng-upload CSV dan menjalankan K-Means | melihat pengelompokan pada data saya |
| US-06 | Pengguna HP | memakai simulasi dengan layar sentuh | belajar di mana saja |
| US-07 | Pengguna | memutar visual 3D neural network | memahami struktur lapisan dan bobot |
| US-08 | Pengguna | mengerjakan kuis setelah simulasi | mengukur pemahaman saya |

## 16. Kriteria Penerimaan (Acceptance Criteria) – Contoh

**FR-10 / FR-13 (Kontrol dan mode langkah):**

- Tombol Step maju tepat satu langkah algoritma dan memperbarui kanvas, panel penjelasan, dan baris pseudocode aktif secara bersamaan.
- Tombol Reset mengembalikan simulasi ke keadaan awal dengan parameter yang sedang dipilih.
- Mengubah parameter saat simulasi berjalan akan menghentikan dan menjalankan ulang simulasi dengan parameter baru, tanpa error.

**FR-14 (Simulasi 3D):**

- Pengguna dapat memutar (drag), zoom (scroll/pinch), dan pan.
- Pada perangkat tanpa WebGL, versi 2D ditampilkan otomatis dengan pesan informatif.
- Frame rate ≥ 30 FPS dengan hingga 2.000 titik data pada laptop kelas menengah.

**FR-15 (Upload CSV):**

- File > 5 MB atau bukan CSV ditolak dengan pesan jelas.
- Pengguna dapat memilih kolom fitur dan target; kolom non-numerik ditangani sesuai kebutuhan metode atau diberi peringatan.
- Data tidak dikirim ke server.

## 17. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Cakupan terlalu luas (puluhan metode) | Proyek tidak selesai | Prioritas P1/P2/P3, rilis bertahap, template modul seragam |
| Performa 3D buruk di perangkat lemah | Pengalaman buruk | Fallback 2D, instancing, batasi jumlah titik, deteksi kemampuan perangkat |
| Kesalahan implementasi algoritma | Konten menyesatkan | Uji terhadap scikit-learn/statsmodels, review sejawat, dataset referensi |
| Beban menulis konten teori | Proses lambat | MDX modular, template penulisan, tulis konten bersamaan dengan modul |
| Animasi berlebihan mengganggu pemahaman | UX buruk | Animasi bermakna, kontrol kecepatan, opsi kurangi gerak |
| Ukuran bundle besar (Three.js, TF.js) | Loading lambat | Dynamic import per halaman, lazy-load, code-splitting |
| Kompleksitas ARIMA/LSTM di browser | Sulit dibangun | Tunda ke P2/P3; gunakan Pyodide atau API Flask bila perlu |

## 18. Asumsi dan Pertanyaan Terbuka

**Asumsi:**

- Target awal adalah pengguna berbahasa Indonesia, dengan bahasa Inggris sebagai tambahan.
- Rilis awal tidak mewajibkan login.
- Seluruh komputasi simulasi dilakukan di browser.

**Pertanyaan untuk diputuskan:**

1. Apakah proyek ini untuk tugas akhir/skripsi, portofolio, atau produk publik? (menentukan kedalaman konten dan kebutuhan dokumentasi)
2. Apakah backend Flask + MySQL ingin dipakai sejak awal, atau MVP statis dulu?
3. Apakah ada target dosen/institusi tertentu sebagai pengguna awal?
4. Siapa yang menulis konten teori dan kuis? Sendiri atau bersama tim?
5. Apakah ada rencana monetisasi (donasi, premium, kerja sama kampus)?

## 19. Lampiran: Saran Identitas Visual

- **Nama kerja:** AlgoLab, Simulgo, atau Algoritmaku.
- **Gaya:** modern, bersih, dengan nuansa "laboratorium" (grid halus, aksen neon pada mode gelap).
- **Warna:** satu warna utama per domain agar mudah dikenali: Forecasting (biru), NLP (ungu), Data Mining (hijau/teal), Machine Learning (oranye), Pathfinding dan Spasial (merah magenta).
- **Tipografi:** sans-serif modern untuk UI (misalnya Inter/Plus Jakarta Sans) dan monospace untuk kode (JetBrains Mono).
- **Mikro-interaksi Framer Motion:** kartu domain yang terangkat saat hover, transisi halaman berbasis layout, reveal saat scroll, penanda langkah aktif yang bergeser halus.
