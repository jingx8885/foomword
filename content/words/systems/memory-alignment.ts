import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 2,
  order: 5,
  en: {
    name: "Memory Alignment",
    meaning: "Place data at an address that is a multiple of its required alignment.",
    task: "Round byte offset 13 up to the next 8-byte boundary and return the aligned offset",
  },
  zh: {
    name: "内存对齐",
    meaning: "将数据放在地址为指定对齐值整数倍的位置。",
    task: "将字节偏移 13 向上调整到最近的 8 字节边界，返回新偏移",
  },
  ja: {
    name: "メモリアラインメント",
    meaning: "必要な境界サイズの倍数となるアドレスにデータを置きます。",
    task: "バイト位置 13 を次の 8 バイト境界まで切り上げた位置を返して",
  },
  es: {
    name: "Alineación de memoria",
    meaning: "Sitúa los datos en direcciones múltiplos de su alineación requerida.",
    task: "Redondea hacia arriba el desplazamiento de 13 bytes al próximo múltiplo de 8 bytes",
  },
  ko: {
    name: "메모리 정렬",
    meaning: "요구하는 정렬 크기의 배수인 주소에 데이터를 놓습니다.",
    task: "바이트 오프셋 13을 다음 8바이트 경계로 올림한 값을 반환해 줘",
  },
  fr: {
    name: "Alignement mémoire",
    meaning: "On place une donnée à une adresse multiple de l’alignement requis.",
    task: "Arrondis le décalage de 13 octets à la prochaine limite de 8 octets",
  },
  tags: "C C++ Rust Zig ABI padding struct layout",
  related: ['memory-pool', 'heap', 'memory-fragmentation', 'simd', 'cache-line'],
  demo: () => {
    const offset = 13
    const alignment = 8
    return Math.ceil(offset / alignment) * alignment
  },
  expected: 16,
} satisfies WordDefinition
