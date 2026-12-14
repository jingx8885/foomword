import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Memory Coalescing",
    meaning: "Nearby accesses by a warp can share memory transactions.",
    prompt: "Our {target} matrix kernel reads down columns. Remap adjacent lanes to neighboring columns and compare the number of 32-byte sectors touched per warp.",
    task: "4 × float32 · stride = [1, 8] · distinct 32 B sectors",
  },
  zh: {
    name: "合并访存",
    meaning: "把同一线程束中相近地址的访问合并到更少的内存事务中。",
    prompt: "{target} 的行主序矩阵核函数按列跳着读。把相邻线程改成读同行相邻列，比较每个 warp 触及的 32 字节扇区数。",
    task: "4 × float32 · stride = [1, 8] · distinct 32 B sectors",
  },
  ja: {
    name: "メモリアクセスの集約",
    meaning: "ワープ内の近いアドレスへのアクセスをまとめます。",
    prompt: "{target} の行優先行列で隣接レーンを同じ行の隣の列に割り当て、32 バイトセクター数を比較してください。",
    task: "4 × float32 · stride = [1, 8] · distinct 32 B sectors",
  },
  es: {
    name: "Accesos agrupados",
    meaning: "Las lecturas cercanas de un warp pueden compartir transacciones.",
    prompt: "El kernel en {target} salta entre filas. Asigna columnas contiguas a hilos vecinos y compara los sectores de 32 bytes leídos.",
    task: "4 × float32 · stride = [1, 8] · distinct 32 B sectors",
  },
  ko: {
    name: "병합 메모리 접근",
    meaning: "워프 내 가까운 주소의 접근을 적은 수의 전송으로 묶어요.",
    prompt: "{target} 행 우선 행렬에서 인접 레인에 이웃 열을 할당하고 32바이트 섹터 수를 비교해 주세요.",
    task: "4 × float32 · stride = [1, 8] · distinct 32 B sectors",
  },
  fr: {
    name: "Accès coalescés",
    meaning: "Les accès voisins d’un warp peuvent partager une transaction.",
    prompt: "Le noyau en {target} lit par colonne. Affecte des colonnes voisines aux voies adjacentes et compare les secteurs de 32 octets touchés.",
    task: "4 × float32 · stride = [1, 8] · distinct 32 B sectors",
  },
  tags: "cuda c++ nvidia gpu coalesced access stride transaction 访存",
  related: ['global-memory', 'shared-memory', 'memory-copy'],
  demo: () => {
    const addresses = [0, 4, 8, 12]
    return [1, 8].map(stride => new Set(addresses.map(address => Math.floor(address * stride / 32))).size)
  },
  expected: [1,4],
} satisfies WordDefinition
