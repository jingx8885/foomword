import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Byte",
    meaning: "A storage unit normally containing eight bits.",
    prompt: "The {target} binary viewer drops leading zeros. Print each byte as exactly eight bits and test values 0 and 255.",
    task: "[0,1,127,255] → 8-bit binary",
  },
  zh: {
    name: "字节",
    meaning: "常用的存储单位，一个字节通常由 8 位组成。",
    prompt: "{target} 二进制查看器把开头的零省掉了。每个字节固定显示 8 位，用 0 和 255 测两端。",
    task: "[0,1,127,255] → 8-bit binary",
  },
  ja: {
    name: "バイト",
    meaning: "通常 8 ビットの記憶単位です。",
    prompt: "{target} で先頭の 0 を残し、各バイトを 8 桁で 0 と 255 も表示してください。",
    task: "[0,1,127,255] → 8-bit binary",
  },
  es: {
    name: "Byte",
    meaning: "Unidad de almacenamiento normalmente de ocho bits.",
    prompt: "Muestra en {target} ocho bits por byte con ceros iniciales y prueba 0 y 255.",
    task: "[0,1,127,255] → 8-bit binary",
  },
  ko: {
    name: "바이트",
    meaning: "보통 8비트의 저장 단위예요.",
    prompt: "{target} 뷰어에서 앞의 0을 유지해 8자리로 표시하고 0과 255를 검사해 주세요.",
    task: "[0,1,127,255] → 8-bit binary",
  },
  fr: {
    name: "Octet",
    meaning: "Unité de stockage de huit bits.",
    prompt: "Affiche huit bits par octet en {target} avec les zéros initiaux et teste 0 et 255.",
    task: "[0,1,127,255] → 8-bit binary",
  },
  tags: "c rust binary octet 字节",
  related: ['data-type', 'struct', 'pointer'],
  demo: () => {
    return [0,1,127,255].map(value => value.toString(2).padStart(8,'0'))
  },
  expected: ['00000000','00000001','01111111','11111111'],
} satisfies WordDefinition
