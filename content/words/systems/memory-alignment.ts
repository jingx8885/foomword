import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 2,
  order: 5,
  en: {
    name: "Memory Alignment",
    meaning: "Place data at an address that is a multiple of its required alignment.",
    prompt: "Align each {target} record to the next 8-byte boundary. Report padding and avoid adding eight bytes when the offset is already aligned.",
    task: "Round byte offset 13 up to the next 8-byte boundary and return the aligned offset",
  },
  zh: {
    name: "内存对齐",
    meaning: "将数据放在地址为指定对齐值整数倍的位置。",
    prompt: "{target} 记录起点需要按 8 字节对齐。列出补了多少字节，本来就对齐时别再补 8 个。",
    task: "将字节偏移 13 向上调整到最近的 8 字节边界，返回新偏移",
  },
  ja: {
    name: "メモリアラインメント",
    meaning: "必要な境界サイズの倍数となるアドレスにデータを置きます。",
    prompt: "{target} のレコードを 8 バイト境界にそろえ、整列済みなら余白を足さないでください。",
    task: "バイト位置 13 を次の 8 バイト境界まで切り上げた位置を返して",
  },
  es: {
    name: "Alineación de memoria",
    meaning: "Sitúa los datos en direcciones múltiplos de su alineación requerida.",
    prompt: "Alinea registros en {target} a ocho bytes y no añadas relleno si ya están alineados.",
    task: "Redondea hacia arriba el desplazamiento de 13 bytes al próximo múltiplo de 8 bytes",
  },
  ko: {
    name: "메모리 정렬",
    meaning: "요구하는 정렬 크기의 배수인 주소에 데이터를 놓습니다.",
    prompt: "{target} 레코드를 8바이트에 맞추고 정렬된 경우 패딩을 추가하지 마세요.",
    task: "바이트 오프셋 13을 다음 8바이트 경계로 올림한 값을 반환해 줘",
  },
  fr: {
    name: "Alignement mémoire",
    meaning: "On place une donnée à une adresse multiple de l’alignement requis.",
    prompt: "En {target} aligne les enregistrements sur huit octets sans ajout si déjà alignés.",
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
