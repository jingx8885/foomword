import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 10,
  order: 12,
  en: {
    name: "Memory Fragmentation",
    meaning: "Separated free regions can have enough total space but no single region large enough for a request.",
    task: "Given separate free blocks of 3, 4 and 2 bytes, return the total free bytes and whether a contiguous 6-byte allocation fits",
  },
  zh: {
    name: "内存碎片",
    meaning: "分散的空闲区域即使总量足够，也可能找不到满足请求的单个连续区域。",
    task: "有 3、4、2 字节的三个分离空闲块，返回空闲字节总数及能否分配连续 6 字节",
  },
  ja: {
    name: "メモリ断片化",
    meaning: "空き容量の合計が足りても、連続した空き領域を確保できないことがあります。",
    task: "分かれた空き領域が 3、4、2 バイトのとき、空き合計 total と連続 6 バイトを確保できるか fits を返して",
  },
  es: {
    name: "Fragmentación de memoria",
    meaning: "Puede haber suficiente espacio libre en total pero ningún bloque contiguo adecuado.",
    task: "Con bloques libres separados de 3, 4 y 2 bytes devuelve total de bytes libres y fits si caben 6 bytes contiguos",
  },
  ko: {
    name: "메모리 단편화",
    meaning: "총 여유 공간이 충분해도 연속된 빈 공간이 모자랄 수 있습니다.",
    task: "분리된 빈 블록이 3, 4, 2바이트일 때 빈 바이트 합계 total과 연속 6바이트 할당 가능 여부 fits를 반환해 줘",
  },
  fr: {
    name: "Fragmentation mémoire",
    meaning: "Il peut rester assez d’espace au total sans qu’un bloc libre soit assez grand.",
    task: "Pour des blocs libres séparés de 3, 4 et 2 octets, renvoie total pour les octets libres et fits pour la possibilité d’allouer 6 octets contigus",
  },
  tags: "C C++ Rust heap allocator external fragmentation",
  related: ['memory-pool', 'heap', 'memory-alignment'],
  demo: () => {
    const blocks = [3, 4, 2]
    const total = blocks.reduce((sum, size) => sum + size, 0)
    return { total, fits: blocks.some(size => size >= 6) }
  },
  expected: { total: 9, fits: false },
} satisfies WordDefinition
