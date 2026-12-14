import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "PagedAttention",
    meaning: "Uses a block table to access KV data stored in noncontiguous physical blocks.",
    prompt: "After the {target} allocator reuses a block, decoding reads stale values. Trace logical token positions to physical KV blocks and verify the offsets at page boundaries.",
    task: "block table = [7, 2, 9] · size = 4 · [0, 4, 9] → [block, offset]",
  },
  zh: {
    name: "分页注意力",
    meaning: "通过块表访问分散在不同物理块中的 KV 数据。",
    prompt: "{target} 分配器复用块之后，解码偶尔读到旧值。把逻辑词元位置映射到实际 KV 块，重点核对跨页处的块号和偏移。",
    task: "block table = [7, 2, 9] · size = 4 · [0, 4, 9] → [block, offset]",
  },
  ja: {
    name: "ページ化アテンション",
    meaning: "ブロック表で非連続な KV 領域を参照します。",
    prompt: "{target} のブロック再利用後に古い値を読みます。論理位置を物理ブロックに対応させ、境界のオフセットを調べてください。",
    task: "block table = [7, 2, 9] · size = 4 · [0, 4, 9] → [block, offset]",
  },
  es: {
    name: "Atención paginada",
    meaning: "Una tabla ubica los datos KV en bloques físicos no contiguos.",
    prompt: "Tras reutilizar un bloque en {target} se leen datos antiguos. Traza las posiciones hasta los bloques y valida los desplazamientos al cambiar de página.",
    task: "block table = [7, 2, 9] · size = 4 · [0, 4, 9] → [block, offset]",
  },
  ko: {
    name: "페이지드 어텐션",
    meaning: "블록 테이블로 흩어진 물리 KV 블록에 접근해요.",
    prompt: "{target}에서 블록 재사용 후 예전 값이 읽혀요. 논리 위치와 물리 블록을 연결해 페이지 경계의 오프셋을 검사해 주세요.",
    task: "block table = [7, 2, 9] · size = 4 · [0, 4, 9] → [block, offset]",
  },
  fr: {
    name: "Attention paginée",
    meaning: "Une table relie les positions aux blocs KV physiques non contigus.",
    prompt: "Dans le service en {target}, un bloc recyclé fournit des valeurs périmées. Trace les correspondances et vérifie les décalages en bord de page.",
    task: "block table = [7, 2, 9] · size = 4 · [0, 4, 9] → [block, offset]",
  },
  tags: "llm python 推理引擎 大模型 pagedattention vllm block table page 分页注意力",
  related: ['prefill', 'kv-cache', 'prefix-caching'],
  demo: () => {
    const blocks = [7, 2, 9]
    const blockSize = 4
    return [0, 4, 9].map(position => [blocks[Math.floor(position / blockSize)], position % blockSize])
  },
  expected: [[7,0],[2,0],[9,1]],
} satisfies WordDefinition
