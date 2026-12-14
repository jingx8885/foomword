import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 9,
  order: 1,
  en: {
    name: "Memory Pool",
    meaning: "Reserve memory blocks in advance and reuse returned blocks to reduce allocation work.",
    prompt: "Our {target} audio callback allocates too often. Start with free blocks [0,1,{input}], reuse the most recently released block and verify no two live buffers share an ID.",
    task: "Simulate a pool with free blocks [0,1,{input}]. Take two from the end, put the first back at the end and take one more. Return all three IDs",
  },
  zh: {
    name: "内存池",
    meaning: "预先分配一批内存块，回收后重复使用，减少分配开销。",
    prompt: "{target} 音频回调频繁分配内存。空闲块从 [0,1,{input}] 开始，优先复用刚归还的块，确认在用的缓冲区不会拿到相同编号。",
    task: "空闲内存块为 [0,1,{input}]，从末尾取两块，将第一块放回末尾，再取一块，依次返回三次取出的编号",
  },
  ja: {
    name: "メモリプール",
    meaning: "メモリを先に確保し、返却されたブロックを再利用します。",
    prompt: "{target} の音声処理で [0,1,{input}] から直近の返却領域を再利用し、使用中の重複を防いでください。",
    task: "空き [0,1,{input}] の末尾から 2 個取り、最初の 1 個を末尾に戻してもう 1 個取り、取得した 3 個の ID を返して",
  },
  es: {
    name: "Reserva de memoria",
    meaning: "Reserva bloques de memoria y reutiliza los devueltos para reducir el coste de asignación.",
    prompt: "En {target} parte de [0,1,{input}], reutiliza el último bloque liberado y evita ID activos duplicados.",
    task: "De [0,1,{input}] libres toma dos bloques por el final, devuelve el primero al final y toma otro. Devuelve los tres ID obtenidos",
  },
  ko: {
    name: "메모리 풀",
    meaning: "메모리 블록을 미리 확보하고 반납한 블록을 재사용합니다.",
    prompt: "{target} 오디오 풀 [0,1,{input}]에서 최근 반납 블록을 먼저 쓰고 사용 중 ID 중복을 막아 주세요.",
    task: "빈 블록 [0,1,{input}] 끝에서 두 개를 꺼내 첫 블록을 끝에 돌려놓고 하나 더 꺼낸 뒤 꺼낸 ID 세 개를 반환해 줘",
  },
  fr: {
    name: "Pool de mémoire",
    meaning: "On réserve des blocs de mémoire et on réutilise les blocs rendus pour réduire les allocations.",
    prompt: "En {target} pars de [0,1,{input}], recycle le dernier bloc rendu et évite les ID actifs en double.",
    task: "Prends deux blocs en fin de liste libre [0,1,{input}], remets le premier à la fin puis prends-en un autre. Renvoie les trois identifiants obtenus",
  },
  tags: "C C++ Rust Zig allocation allocator reuse free list",
  related: ['object-pooling', 'particle-system', 'heap', 'memory-fragmentation', 'memory-alignment'],
  trial: {
    variable: "lastBlock",
    initial: 2,
    alternatives: {"5":[5,1,5],"9":[9,1,9]},
  },
  effect: [
    "Block {0} was returned to the pool. The third allocation reuses block {2}.",
    "第一个取出的块 {0} 被放回池中。第三次分配又拿到了块 {2}，没有新建。",
    "ブロック {0} を戻したので、3 回目は {2} を再利用します。",
    "Se devuelve el bloque {0}. La tercera asignación reutiliza el bloque {2}.",
    "블록 {0}을 반납해 세 번째 할당에서 {2}을 재사용합니다.",
    "Le bloc {0} est rendu au pool. La troisième allocation réutilise le bloc {2}.",
  ],
  demo: (lastBlock = 2) => {
    const free = [0, 1, lastBlock]
    const [first] = free.splice(-1, 1)
    const second = free.pop()
    free.push(first)
    return [first, second, free.pop()]
  },
  expected: [2, 1, 2],
} satisfies WordDefinition
