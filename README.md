# AlgoLab — Ensiklopedia Simulasi Interaktif Algoritma Informatika

**AlgoLab** adalah platform web pembelajaran dan ensiklopedia visual interaktif untuk memahami algoritma informatika, *data mining*, peramalan deret waktu, sistem pendukung keputusan (SPK), hingga *computer vision* secara langsung di peramban web.

Seluruh perhitungan berjalan **secara deterministik di sisi klien (*client-side*)** langkah demi langkah dengan visualisasi **3D Isometric SVG**, kalkulasi matematis nyata, sinkronisasi *pseudocode*, profil sejarah penemu, dan kuis evaluasi di setiap modul.

---

## Fitur Utama

- **16 Modul Interaktif di 7 Domain Keilmuan** — Setiap domain memiliki identitas warna fungsional dan *Domain Accent Rim* di kanvas simulasi.
- **Visualisasi 3D Isometric SVG** — Ringan (60 FPS), tajam di segala resolusi, dan dibangun di atas helper bersama (`src/components/workspace/iso3d.tsx`).
- **Kontrol Pemutaran Langkah Demi Langkah** — Tombol *Play/Pause*, *Step Forward/Back*, *Reset*, *Timeline Scrubber*, dan pengatur kecepatan (`0.5x`, `1x`, `2x`).
- **Inspektor 4 Tab Terstruktur**:
  1. **Langkah**: Penjelasan fase aktif + rincian perhitungan matematis riil (*live variables*).
  2. **Pseudocode**: Sorotan baris kode aktif yang tersinkronisasi dengan langkah simulasi.
  3. **Sejarah & Alur**: Profil penemu, tahun publikasi, makalah rujukan asli, mekanisme kerja, dan studi kasus dunia nyata.
  4. **Kuis**: Evaluasi pemahaman konseptual lengkap dengan pembahasan jawaban.
- **Arsitektur Desain Modern** — Mengusung palet gelap presisi (`#000000` / `#181818` / `#272727`), tipografi `Geist` & `Geist Mono`, latar *Architectural Grid*, dan koreografi animasi **Framer Motion**.

---

## Daftar 7 Domain & 16 Modul Algoritma

| Domain | Warna Aksen | Modul Algoritma | Rute Simulasi | Fokus Konsep & Kalkulasi |
| :--- | :--- | :--- | :--- | :--- |
| **Computer Vision** | `#6366F1` (Electric Indigo) | **CNN (Convolutional Neural Network)** | `/simulate/cnn` | Konvolusi *sliding kernel* 3×3, ReLU, dan Max Pooling 2×2 |
| **Computer Vision** | `#6366F1` (Electric Indigo) | **ResNet-50 (Residual Network)** | `/simulate/resnet-50` | *Bottleneck* 1×1→3×3→1×1, *Skip Connection* $H(x)=F(x)+x$, retensi gradien |
| **Computer Vision** | `#6366F1` (Electric Indigo) | **YOLO (Grid, IoU & NMS)** | `/simulate/yolo` | Grid $S\times S$, skor *confidence*, IoU, dan *Non-Maximum Suppression* |
| **Computer Vision** | `#6366F1` (Electric Indigo) | **Sobel Edge Detection** | `/simulate/sobel-edge` | Gradien $G_x, G_y$, magnitudo $G=\sqrt{G_x^2+G_y^2}$, arah sudut $\theta$ |
| **Computer Vision** | `#6366F1` (Electric Indigo) | **Vision Transformer (ViT)** | `/simulate/vit` | *Patchify*, *Positional Embedding*, dan *Self-Attention* antar patch |
| **SPK (Keputusan)** | `#F43F5E` (Rose Coral) | **SAW (Simple Additive Weighting)** | `/simulate/saw` | Normalisasi Benefit/Cost dan penjumlahan terbobot $V_i$ |
| **SPK (Keputusan)** | `#F43F5E` (Rose Coral) | **TOPSIS** | `/simulate/topsis` | Normalisasi Euclidean, solusi ideal $A^+/A^-$, jarak $D^+/D^-$, skor $V_i$ |
| **Data Mining** | `#10B981` (Emerald Green) | **K-Means Clustering** | `/simulate/k-means` | Jarak Euclidean, pembaruan *centroid*, dan inersia (WCSS) |
| **Data Mining** | `#10B981` (Emerald Green) | **Apriori (Association Rule)** | `/simulate/apriori` | Kandidat $C_k \rightarrow L_k$, *Support*, *Confidence*, dan *Lift Ratio* |
| **Data Mining** | `#10B981` (Emerald Green) | **DBSCAN** | `/simulate/dbscan` | Kepadatan titik radius $\varepsilon$, `MinPts`, *Core/Border/Noise* |
| **Forecasting** | `#06B6D4` (Cyan Blue) | **Moving Average & SES** | `/simulate/moving-average` | *Simple Moving Average* (SMA) & *Single Exponential Smoothing* (SES) |
| **Forecasting** | `#06B6D4` (Cyan Blue) | **ARIMA$(p,d,q)$** | `/simulate/arima` | *Differencing* orde-$d$, ACF(1)/ACF(2), proyeksi + 95% *Confidence Band*, AIC/RMSE |
| **Forecasting** | `#06B6D4` (Cyan Blue) | **Holt-Winters** | `/simulate/holt-winters` | Dekomposisi *Level*, *Trend*, dan *Seasonality* ($\alpha, \beta, \gamma$) |
| **Pathfinding** | `#38BDF8` (Sky Blue) | **A\* (A-Star) Pathfinding** | `/simulate/a-star` | Fungsi biaya $f(n) = g(n) + h(n)$ (Manhattan / Euclidean) |
| **Machine Learning** | `#F59E0B` (Amber Gold) | **K-Nearest Neighbors (KNN)** | `/simulate/knn` | Jarak ke titik *query* dan *majority voting* $k$ tetangga |
| **NLP** | `#8B5CF6` (Violet Purple) | **Tokenisasi & TF-IDF** | `/simulate/tfidf` | Tokenisasi, *stopword removal*, TF, IDF, dan bobot TF-IDF |

*(Selain 16 modul penuh di atas, halaman utama juga menyediakan mini-simulator interaktif **Dijkstra Shortest Path**).*

---

## Stack Teknologi

- **Framework**: [Next.js 16.5.3](https://nextjs.org/) (App Router, Turbopack, Cache Components, Partial Prefetching)
- **UI & Bahasa**: React 19.3.0, TypeScript 5, Tailwind CSS v4
- **Animasi**: Framer Motion 14 (`cubic-bezier(0.32, 0.72, 0, 1)`)
- **Ikon**: Lucide React

---

## Struktur Proyek

```text
src/
├── app/
│   ├── layout.tsx                   # Root layout, font Geist & Geist Mono, metadata SEO
│   ├── globals.css                  # Token warna global & aturan tipografi
│   ├── page.tsx                     # Landing page (Hero Architectural Grid, Cockpit, Bento, Katalog, FAQ)
│   └── simulate/
│       ├── layout.tsx               # Metadata halaman katalog simulasi
│       ├── page.tsx                 # Indeks katalog & filter 7 domain
│       └── [id]/page.tsx            # Halaman dinamis workspace simulasi
├── components/
│   ├── HeroArchitecturalGrid.tsx    # Latar grid koordinat halus dengan pulsa data
│   ├── MotionPrimitives.tsx         # Komponen animasi Framer Motion (HeroReveal, FluidReveal, FluidCard)
│   ├── BentoDomainGrid.tsx          # Kartu 7 domain keilmuan
│   ├── MiniSimulatorHero.tsx        # Kokpit demo Dijkstra di landing page
│   ├── Navbar.tsx                   # Fluid island navigation bar
│   ├── TaglineReveal.tsx            # Pengungkapan teks per kata berbasis scroll
│   ├── UniversalWorkspace.tsx       # Kerangka utama workspace split-view
│   └── workspace/
│       ├── iso3d.tsx                # Helper proyeksi 3D Isometric SVG (IsoBlock, IsoFloorGrid, IsoSphereNode)
│       ├── PlaybackControls.tsx     # Bilah kontrol pemutaran & timeline scrubber
│       ├── InspectorPanel.tsx       # Panel 4 tab (Langkah, Pseudocode, Sejarah, Kuis)
│       ├── types.ts                 # Kontrak props renderer modular
│       └── renderers/               # 16 renderer 3D SVG per algoritma + registry index.ts
├── lib/
│   └── algorithms/                  # 16 engine algoritma deterministik + registry index.ts
└── types/
    └── algorithm.ts                 # Definisi tipe generik AlgorithmModule<P, S>
```

---

## Cara Menjalankan Secara Lokal

1. **Instal dependensi**:
   ```bash
   npm install
   ```

2. **Jalankan server pengembangan**:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di peramban web.

3. **Verifikasi tipe TypeScript & build produksi**:
   ```bash
   npx tsc --noEmit
   npm run build
   ```

---

## Cara Menambah Modul Algoritma Baru

Berkat arsitektur modular di `UniversalWorkspace.tsx` dan registry terpusat, penambahan metode baru cukup melalui 3 langkah:

1. **Buat engine algoritma** di `src/lib/algorithms/<domain>/<nama>.ts` yang mengimplementasikan `AlgorithmModule<P, S>` (`defaultParams`, `pseudocode`, `history`, `description`, `quizzes`, dan `generateSteps(params)`).
2. **Buat renderer 3D SVG** di `src/components/workspace/renderers/<Nama>Renderer.tsx` (dapat memanfaatkan `IsoBlock`, `IsoFloorGrid`, dan `IsoSphereNode` dari `iso3d.tsx`).
3. **Daftarkan modul** di `src/lib/algorithms/index.ts` (`allAlgorithms`) dan di `src/components/workspace/renderers/index.ts` (`ALGORITHM_RENDERERS`). Rute `/simulate/<id>` akan otomatis dibuat saat build.
