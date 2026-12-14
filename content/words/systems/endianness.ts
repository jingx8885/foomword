import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 1,
  order: 6,
  en: {
    name: "Endianness",
    meaning: "Byte order determines which byte of a multi-byte value goes at the lowest address.",
    task: "Write 0x1234 as a little-endian unsigned 16-bit integer and return the two bytes in decimal memory order",
  },
  zh: {
    name: "字节序",
    meaning: "字节序决定一个多字节数值的哪个字节存放在最低地址。",
    task: "按小端序写入 16 位无符号整数 0x1234，按内存顺序返回两个字节的十进制值",
  },
  ja: {
    name: "エンディアン",
    meaning: "複数バイトの値で、どのバイトを最小アドレスに置くかを決めます。",
    task: "0x1234 を符号なし 16 ビットのリトルエンディアンで書き、メモリ順に 2 バイトを十進数で返して",
  },
  es: {
    name: "Orden de bytes",
    meaning: "El orden de bytes determina qué byte de un valor ocupa la dirección más baja.",
    task: "Escribe 0x1234 como entero sin signo de 16 bits en little-endian y devuelve ambos bytes en decimal y en orden de memoria",
  },
  ko: {
    name: "엔디언",
    meaning: "여러 바이트 값에서 가장 낮은 주소에 어떤 바이트를 놓을지 정합니다.",
    task: "0x1234를 부호 없는 16비트 리틀 엔디언으로 쓰고 두 바이트를 메모리 순서대로 십진수로 반환해 줘",
  },
  fr: {
    name: "Boutisme",
    meaning: "L’ordre des octets détermine quel octet d’une valeur occupe l’adresse la plus basse.",
    task: "Écris 0x1234 en entier non signé de 16 bits petit-boutiste et renvoie les deux octets en décimal dans l’ordre mémoire",
  },
  tags: "C C++ Rust JavaScript binary little endian big endian",
  related: ['bit-mask', 'twos-complement', 'integer-overflow', 'fixed-point-arithmetic'],
  demo: () => {
    const bytes = new Uint8Array(2)
    const view = new DataView(bytes.buffer)
    view.setUint16(0, 0x1234, true)
    return Array.from(bytes)
  },
  expected: [52, 18],
} satisfies WordDefinition
