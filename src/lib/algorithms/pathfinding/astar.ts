import { AlgorithmModule, BaseStepState } from '@/types/algorithm';

export interface GridCoord {
  r: number;
  c: number;
}

export interface AStarCell {
  r: number;
  c: number;
  isWall: boolean;
  isStart: boolean;
  isTarget: boolean;
  g: number;
  h: number;
  f: number;
  parent: GridCoord | null;
  status: 'unvisited' | 'open' | 'closed' | 'path';
}

export interface AStarStepState extends BaseStepState {
  grid: AStarCell[][];
  currentCell: GridCoord | null;
  openSetCount: number;
  closedSetCount: number;
  pathLength: number;
  heuristicType: 'manhattan' | 'euclidean';
  heuristicWeight: number;
}

export interface AStarParams {
  rows: number;
  cols: number;
  start: GridCoord;
  target: GridCoord;
  walls: GridCoord[];
  heuristic: 'manhattan' | 'euclidean';
  weight: number;
  allowDiagonal: boolean;
}

function calculateHeuristic(
  a: GridCoord,
  b: GridCoord,
  type: 'manhattan' | 'euclidean'
): number {
  const dx = Math.abs(a.c - b.c);
  const dy = Math.abs(a.r - b.r);
  if (type === 'manhattan') {
    return dx + dy;
  }
  return Math.sqrt(dx * dx + dy * dy);
}

export const aStarModule: AlgorithmModule<AStarParams, AStarStepState> = {
  id: 'a-star',
  name: 'A* (A-Star) Pathfinding',
  shortName: 'A* Pathfinding',
  domain: 'pathfinding',
  difficulty: 'intermediate',
  estimatedTimeMinutes: 20,
  tagline: 'Algoritma pencarian rute terpendek dengan panduan fungsi heuristik cerdas.',

  history: {
    inventors: ['Peter Hart', 'Nils Nilsson', 'Bertram Raphael'],
    year: 1968,
    institutionOrContext: 'Stanford Research Institute (SRI International)',
    backgroundContext:
      'Dikembangkan pada tahun 1968 di Stanford Research Institute sebagai bagian dari proyek robot Shakey—robot bergerak otonom pertama di dunia. Para peneliti membutuhkan algoritma perencanaan jalur yang tidak mengeksplorasi seluruh ruang secara membabi-buta seperti Dijkstra murni, namun tetap menjamin penemuan rute terpendek secara optimal.',
    originalPaper: {
      title: 'A Formal Basis for the Heuristic Determination of Minimum Cost Paths',
      publishedIn: 'IEEE Transactions on Systems Science and Cybernetics (Vol. 4, No. 2)',
      year: 1968,
    },
  },

  description: {
    overview:
      'A* adalah algoritma pencarian rute terbaik pada graf yang menggabungkan keunggulan algoritma Dijkstra (yang menjamin jalur terpendek dari titik awal) dengan Greedy Best-First Search (yang mengutamakan kecepatan menuju target melalui perkiraan jarak/heuristik).',
    workflow: [
      {
        stepNumber: 1,
        title: 'Inisialisasi Antrean Prioritas (Open Set)',
        description:
          'Titik awal dimasukkan ke dalam daftar simpul aktif (Open Set) dengan nilai g=0, h dihitung terhadap target, dan f = g + h.',
      },
      {
        stepNumber: 2,
        title: 'Pemilihan Simpul dengan Nilai f Terkecil',
        description:
          'Algoritma mengambil simpul dari Open Set yang memiliki nilai f(n) terendah sebagai simpul yang paling menjanjikan untuk dievaluasi.',
      },
      {
        stepNumber: 3,
        title: 'Inspeksi & Relaksasi Tetangga (Neighbors)',
        description:
          'Semua tetangga yang valid (bukan dinding dan belum ditutup) dievaluasi biaya g-nya. Jika ditemukan jalur yang lebih murah ke tetangga tersebut, nilai g, h, f diperbarui.',
      },
      {
        stepNumber: 4,
        title: 'Pindahkan ke Closed Set',
        description:
          'Simpul yang selesai dievaluasi dipindahkan ke Closed Set agar tidak diproses berulang.',
      },
      {
        stepNumber: 5,
        title: 'Rekonstruksi Jalur Terpendek',
        description:
          'Begitu simpul target tercapai, algoritma merunut balik penunjuk induk (parent pointer) dari target ke simpul awal untuk menghasilkan rute akhir optimal.',
      },
    ],
    howItWorks:
      'Kunci keunggulan A* terletak pada fungsi evaluasinya: f(n) = g(n) + w * h(n). Di sini, g(n) adalah biaya riil kumulatif dari titik awal ke simpul n, sedangkan h(n) adalah perkiraan biaya dari simpul n ke target. Selama fungsi heuristik bersifat admissible (tidak pernah melebih-lebihkan jarak nyata), A* terbukti secara matematis selalu menemukan jalur terpendek dengan jumlah node yang dieksplorasi jauh lebih sedikit dibanding Dijkstra.',
    realWorldUseCases: [
      'Navigasi Peta Digital (Google Maps, Waze, OpenStreetMap routing)',
      'Video Game Pathfinding (NPC dan unit AI di game RTS/RPG)',
      'Navigasi Robotika Otonom (AGV di gudang Amazon, robot pembersih)',
      'Perutean Sirkuit PCB dan Jaringan Telekomunikasi',
    ],
    advantages: [
      'Menjamin jalur terpendek (optimal) jika heuristik bersifat admissible.',
      'Jauh lebih efisien daripada BFS atau Dijkstra karena terarah menuju target.',
      'Sangat fleksibel (dapat diatur bobot heuristik untuk menyeimbangkan kecepatan vs keakuratan).',
    ],
    limitations: [
      'Membutuhkan konsumsi memori cukup besar untuk menyimpan Open Set dan Closed Set pada graf berukuran masif.',
      'Kinerja sangat bergantung pada pemilihan fungsi heuristik yang tepat.',
    ],
  },

  pseudocode: [
    { lineNumber: 1, code: 'function A_Star(start, goal, heuristic, w):', indent: 0 },
    { lineNumber: 2, code: 'openSet = PriorityQueue([start])', indent: 1 },
    { lineNumber: 3, code: 'closedSet = Set()', indent: 1 },
    { lineNumber: 4, code: 'gScore[start] = 0; fScore[start] = w * heuristic(start, goal)', indent: 1 },
    { lineNumber: 5, code: 'while openSet is not empty:', indent: 1 },
    { lineNumber: 6, code: 'current = openSet.pop_lowest_f()', indent: 2 },
    { lineNumber: 7, code: 'if current == goal: return reconstruct_path(current)', indent: 2 },
    { lineNumber: 8, code: 'closedSet.add(current)', indent: 2 },
    { lineNumber: 9, code: 'for each neighbor in get_neighbors(current):', indent: 2 },
    { lineNumber: 10, code: 'if neighbor in closedSet or neighbor.isWall: continue', indent: 3 },
    { lineNumber: 11, code: 'tentative_g = gScore[current] + distance(current, neighbor)', indent: 3 },
    { lineNumber: 12, code: 'if tentative_g < gScore.get(neighbor, Infinity):', indent: 3 },
    { lineNumber: 13, code: 'parent[neighbor] = current', indent: 4 },
    { lineNumber: 14, code: 'gScore[neighbor] = tentative_g', indent: 4 },
    { lineNumber: 15, code: 'fScore[neighbor] = tentative_g + w * heuristic(neighbor, goal)', indent: 4 },
    { lineNumber: 16, code: 'if neighbor not in openSet: openSet.push(neighbor)', indent: 4 },
    { lineNumber: 17, code: 'return null // Tidak ada rute yang dapat dicapai', indent: 1 },
  ],

  quizzes: [
    {
      id: 'q1',
      question: 'Apa arti komponen g(n) dan h(n) dalam rumus evaluasi A* f(n) = g(n) + h(n)?',
      options: [
        'g(n) adalah biaya riil dari awal, h(n) adalah estimasi heuristik ke tujuan',
        'g(n) adalah estimasi ke tujuan, h(n) adalah biaya riil dari awal',
        'Keduanya merupakan perkiraan jarak acak',
        'g(n) adalah jumlah rintangan, h(n) adalah waktu komputasi',
      ],
      correctIndex: 0,
      explanation:
        'g(n) merepresentasikan biaya riil kumulatif dari titik awal menuju simpul n, sedangkan h(n) adalah fungsi estimasi (heuristik) jarak dari simpul n ke tujuan.',
    },
    {
      id: 'q2',
      question: 'Siapakah yang pertama kali merumuskan algoritma A* pada tahun 1968?',
      options: [
        'Edsger W. Dijkstra',
        'Peter Hart, Nils Nilsson, dan Bertram Raphael',
        'Alan Turing dan John von Neumann',
        'Claude Shannon dan Donald Knuth',
      ],
      correctIndex: 1,
      explanation:
        'A* dirumuskan oleh Peter Hart, Nils Nilsson, dan Bertram Raphael di Stanford Research Institute untuk proyek robotika Shakey.',
    },
    {
      id: 'q3',
      question: 'Apa yang terjadi jika nilai fungsi heuristik h(n) diatur selalu bernilai 0?',
      options: [
        'Algoritma akan berubah menjadi Greedy Best-First Search',
        'Algoritma gagal menemukan jalan',
        'Algoritma berperilaku sama persis seperti algoritma Dijkstra murni',
        'Waktu komputasi menjadi instan',
      ],
      correctIndex: 2,
      explanation:
        'Jika h(n) = 0 untuk setiap simpul, maka f(n) = g(n) + 0 = g(n), yang merupakan rumus pencarian jalur terpendek standar dari algoritma Dijkstra.',
    },
  ],

  defaultParams: {
    rows: 10,
    cols: 15,
    start: { r: 5, c: 2 },
    target: { r: 5, c: 12 },
    walls: [
      { r: 2, c: 6 },
      { r: 3, c: 6 },
      { r: 4, c: 6 },
      { r: 5, c: 6 },
      { r: 6, c: 6 },
      { r: 7, c: 6 },
      { r: 5, c: 8 },
      { r: 6, c: 8 },
      { r: 7, c: 8 },
      { r: 8, c: 8 },
    ],
    heuristic: 'manhattan',
    weight: 1.0,
    allowDiagonal: false,
  },

  generateSteps: (params: AStarParams): AStarStepState[] => {
    const { rows, cols, start, target, walls, heuristic, weight, allowDiagonal } = params;

    // Helper to clone grid
    const createInitGrid = (): AStarCell[][] => {
      const g: AStarCell[][] = [];
      const wallSet = new Set(walls.map((w) => `${w.r},${w.c}`));

      for (let r = 0; r < rows; r++) {
        const row: AStarCell[] = [];
        for (let c = 0; c < cols; c++) {
          const isStart = r === start.r && c === start.c;
          const isTarget = r === target.r && c === target.c;
          const isWall = wallSet.has(`${r},${c}`) && !isStart && !isTarget;
          const hVal = calculateHeuristic({ r, c }, target, heuristic);

          row.push({
            r,
            c,
            isWall,
            isStart,
            isTarget,
            g: isStart ? 0 : Infinity,
            h: Number((hVal * weight).toFixed(1)),
            f: isStart ? Number((hVal * weight).toFixed(1)) : Infinity,
            parent: null,
            status: isStart ? 'open' : 'unvisited',
          });
        }
        row.push();
        g.push(row);
      }
      return g;
    };

    const cloneGrid = (source: AStarCell[][]): AStarCell[][] => {
      return source.map((row) =>
        row.map((cell) => ({
          ...cell,
          parent: cell.parent ? { ...cell.parent } : null,
        }))
      );
    };

    const steps: AStarStepState[] = [];
    const currentGrid = createInitGrid();

    // Step 0: Inisialisasi
    const startH = calculateHeuristic(start, target, heuristic) * weight;
    steps.push({
      stepIndex: 0,
      title: 'Inisialisasi Grid & Titik Awal',
      description: `Titik awal S ditetapkan pada koordinat (${start.r}, ${start.c}) dengan g=0, estimasi heuristik h=${startH.toFixed(
        1
      )}, dan f=${startH.toFixed(1)}. Simpul target G berada pada (${target.r}, ${target.c}).`,
      highlightedLineNumber: 4,
      mathCalculations: {
        'Koordinat Titik Awal (S)': `(${start.r}, ${start.c})`,
        'Koordinat Target (G)': `(${target.r}, ${target.c})`,
        'Biaya Riil g(S)': '0.0',
        'Estimasi Heuristik h(S)': startH.toFixed(1),
        'Total Evaluasi f(S)': startH.toFixed(1),
      },
      grid: cloneGrid(currentGrid),
      currentCell: { ...start },
      openSetCount: 1,
      closedSetCount: 0,
      pathLength: 0,
      heuristicType: heuristic,
      heuristicWeight: weight,
    });

    const openSet: GridCoord[] = [{ ...start }];
    const closedSet = new Set<string>();

    const directions = allowDiagonal
      ? [
          { dr: -1, dc: 0 },
          { dr: 1, dc: 0 },
          { dr: 0, dc: -1 },
          { dr: 0, dc: 1 },
          { dr: -1, dc: -1 },
          { dr: -1, dc: 1 },
          { dr: 1, dc: -1 },
          { dr: 1, dc: 1 },
        ]
      : [
          { dr: -1, dc: 0 },
          { dr: 1, dc: 0 },
          { dr: 0, dc: -1 },
          { dr: 0, dc: 1 },
        ];

    let stepCounter = 1;
    let foundTarget = false;

    while (openSet.length > 0 && !foundTarget) {
      // Find lowest f in openSet
      let lowestIndex = 0;
      for (let i = 1; i < openSet.length; i++) {
        const cellA = currentGrid[openSet[i].r][openSet[i].c];
        const cellLowest = currentGrid[openSet[lowestIndex].r][openSet[lowestIndex].c];
        if (cellA.f < cellLowest.f || (cellA.f === cellLowest.f && cellA.h < cellLowest.h)) {
          lowestIndex = i;
        }
      }

      const currentCoord = openSet[lowestIndex];
      const current = currentGrid[currentCoord.r][currentCoord.c];

      // Remove from openSet
      openSet.splice(lowestIndex, 1);
      closedSet.add(`${currentCoord.r},${currentCoord.c}`);
      current.status = 'closed';

      // Check if target reached
      if (currentCoord.r === target.r && currentCoord.c === target.c) {
        foundTarget = true;

        // Reconstruct path
        let currPtr: GridCoord | null = currentCoord;
        let length = 0;
        while (currPtr) {
          const pathCell: AStarCell = currentGrid[currPtr.r][currPtr.c];
          pathCell.status = 'path';
          currPtr = pathCell.parent;
          length++;
        }

        steps.push({
          stepIndex: stepCounter++,
          title: 'Target Tercapai! Rute Terpendek Berhasil Ditemukan',
          description: `Simpul target G (${target.r}, ${target.c}) telah dicapai dengan total panjang rute ${length} simpul dan akumulasi biaya riil g=${current.g.toFixed(
            1
          )}. Rute optimal telah direkonstruksi.`,
          highlightedLineNumber: 7,
          mathCalculations: {
            'Status Pencarian': 'SUKSES (Optimal)',
            'Panjang Jalur (Nodes)': length,
            'Total Biaya Riil g(Target)': current.g.toFixed(1),
            'Simpul Terjelajah (Closed Set)': closedSet.size,
          },
          grid: cloneGrid(currentGrid),
          currentCell: { ...currentCoord },
          openSetCount: openSet.length,
          closedSetCount: closedSet.size,
          pathLength: length,
          heuristicType: heuristic,
          heuristicWeight: weight,
          isTerminal: true,
        });
        break;
      }

      // Record step of inspecting current node
      steps.push({
        stepIndex: stepCounter++,
        title: `Mengevaluasi Simpul (${currentCoord.r}, ${currentCoord.c})`,
        description: `Simpul (${currentCoord.r}, ${currentCoord.c}) dipilih dari antrean karena memiliki f terkecil: f=${current.f.toFixed(
          1
        )} (g=${current.g.toFixed(1)} + h=${current.h.toFixed(1)}). Simpul kini dimasukkan ke Closed Set.`,
        highlightedLineNumber: 6,
        mathCalculations: {
          'Simpul Aktif': `(${currentCoord.r}, ${currentCoord.c})`,
          'Biaya Riil g(n)': current.g.toFixed(1),
          'Estimasi Heuristik h(n)': current.h.toFixed(1),
          'Total Evaluasi f(n) = g + h': current.f.toFixed(1),
          'Open Set': `${openSet.length} simpul tersisa`,
        },
        grid: cloneGrid(currentGrid),
        currentCell: { ...currentCoord },
        openSetCount: openSet.length,
        closedSetCount: closedSet.size,
        pathLength: 0,
        heuristicType: heuristic,
        heuristicWeight: weight,
      });

      // Expand neighbors
      for (const dir of directions) {
        const nr = currentCoord.r + dir.dr;
        const nc = currentCoord.c + dir.dc;

        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
        if (closedSet.has(`${nr},${nc}`)) continue;

        const neighbor = currentGrid[nr][nc];
        if (neighbor.isWall) continue;

        const moveCost = dir.dr !== 0 && dir.dc !== 0 ? 1.414 : 1.0;
        const tentativeG = current.g + moveCost;

        if (tentativeG < neighbor.g) {
          neighbor.parent = { r: currentCoord.r, c: currentCoord.c };
          neighbor.g = Number(tentativeG.toFixed(1));
          const hVal = calculateHeuristic({ r: nr, c: nc }, target, heuristic);
          neighbor.h = Number((hVal * weight).toFixed(1));
          neighbor.f = Number((neighbor.g + neighbor.h).toFixed(1));

          if (!openSet.some((coord) => coord.r === nr && coord.c === nc)) {
            openSet.push({ r: nr, c: nc });
            neighbor.status = 'open';
          }
        }
      }
    }

    if (!foundTarget) {
      steps.push({
        stepIndex: stepCounter,
        title: 'Pencarian Selesai: Tidak Ada Jalur Valid',
        description:
          'Seluruh simpul yang dapat dijangkau telah dievaluasi, namun target terhalang oleh dinding rintangan permanen.',
        highlightedLineNumber: 17,
        mathCalculations: {
          'Status Pencarian': 'GAGAL (Terhalang Dinding)',
          'Simpul Terjelajah': closedSet.size,
        },
        grid: cloneGrid(currentGrid),
        currentCell: null,
        openSetCount: 0,
        closedSetCount: closedSet.size,
        pathLength: 0,
        heuristicType: heuristic,
        heuristicWeight: weight,
        isTerminal: true,
      });
    }

    return steps;
  },
};
