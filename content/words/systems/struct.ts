import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Struct",
    meaning: "A record combining named fields, possibly with padding for alignment.",
    prompt: "Map a seven-byte file header to a {target} struct. Document offsets and parse each field explicitly so compiler padding cannot change the file format.",
    task: "packed struct · fields [1,2,4] B · no padding → offsets",
  },
  zh: {
    name: "结构体",
    meaning: "把有名字的字段组合成一条记录，字段间可能有对齐填充。",
    prompt: "用 {target} 给 7 字节的文件头定义结构体。列出各字段偏移，按字节显式解析，别让编译器填充影响磁盘格式。",
    task: "packed struct · fields [1,2,4] B · no padding → offsets",
  },
  ja: {
    name: "構造体",
    meaning: "名前付きフィールドをまとめた型で、隙間が入る場合があります。",
    prompt: "{target} で 7 バイトのヘッダーを各位置から読み、構造体の余白に依存しないようにしてください。",
    task: "packed struct · fields [1,2,4] B · no padding → offsets",
  },
  es: {
    name: "Estructura",
    meaning: "Registro de campos con posible relleno de alineación.",
    prompt: "En {target} analiza una cabecera de siete bytes por desplazamientos explícitos sin depender del relleno.",
    task: "packed struct · fields [1,2,4] B · no padding → offsets",
  },
  ko: {
    name: "구조체",
    meaning: "정렬 패딩이 있을 수 있는 이름 붙은 필드 모음이에요.",
    prompt: "{target}로 7바이트 헤더를 필드별로 읽고 패딩에 의존하지 않게 해 주세요.",
    task: "packed struct · fields [1,2,4] B · no padding → offsets",
  },
  fr: {
    name: "Structure",
    meaning: "Regroupe des champs nommés avec un éventuel remplissage.",
    prompt: "En {target} lis les champs d’un en-tête de sept octets par décalage explicite sans dépendre du remplissage.",
    task: "packed struct · fields [1,2,4] B · no padding → offsets",
  },
  tags: "c rust record fields 布局",
  related: ['byte', 'data-type', 'pointer'],
  demo: () => {
    const fields = [1,2,4]
    let offset = 0
    return fields.map(size => {
      const start = offset
      offset += size
      return start
    })
  },
  expected: [0,1,3],
} satisfies WordDefinition
