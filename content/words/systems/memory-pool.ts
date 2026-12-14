import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 9,
  order: 1,
  en: {
    name: "Memory Pool",
    meaning: "Reserve memory blocks in advance and reuse returned blocks to reduce allocation work.",
    task: "Simulate a pool with free blocks [0,1,2]. Take two from the end, put the first back at the end and take one more. Return all three IDs",
  },
  zh: {
    name: "内存池",
    meaning: "预先分配一批内存块，回收后重复使用，减少分配开销。",
    task: "空闲内存块为 [0,1,2]，从末尾取两块，将第一块放回末尾，再取一块，依次返回三次取出的编号",
  },
  ja: {
    name: "メモリプール",
    meaning: "メモリを先に確保し、返却されたブロックを再利用します。",
    task: "空き [0,1,2] の末尾から 2 個取り、最初の 1 個を末尾に戻してもう 1 個取り、取得した 3 個の ID を返して",
  },
  es: {
    name: "Reserva de memoria",
    meaning: "Reserva bloques de memoria y reutiliza los devueltos para reducir el coste de asignación.",
    task: "De [0,1,2] libres toma dos bloques por el final, devuelve el primero al final y toma otro. Devuelve los tres ID obtenidos",
  },
  ko: {
    name: "메모리 풀",
    meaning: "메모리 블록을 미리 확보하고 반납한 블록을 재사용합니다.",
    task: "빈 블록 [0,1,2] 끝에서 두 개를 꺼내 첫 블록을 끝에 돌려놓고 하나 더 꺼낸 뒤 꺼낸 ID 세 개를 반환해 줘",
  },
  fr: {
    name: "Pool de mémoire",
    meaning: "On réserve des blocs de mémoire et on réutilise les blocs rendus pour réduire les allocations.",
    task: "Prends deux blocs en fin de liste libre [0,1,2], remets le premier à la fin puis prends-en un autre. Renvoie les trois identifiants obtenus",
  },
  tags: "C C++ Rust Zig allocation allocator reuse free list",
  related: ['object-pooling', 'particle-system', 'heap', 'memory-fragmentation', 'memory-alignment'],
  trial: {
    variable: "lastBlock",
    initial: 2,
    alternatives: {"5":[5,1,5],"9":[9,1,9]},
  },
  demo: (lastBlock = 2) => {
    const free = [0, 1, lastBlock]
    const [first] = free.splice(-1, 1)
    const second = free.pop()
    free.push(first)
    return [first, second, free.pop()]
  },
  expected: [2, 1, 2],
} satisfies WordDefinition
