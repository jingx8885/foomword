import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 5,
  order: 11,
  en: {
    name: "Baud Rate",
    meaning: "The number of symbols sent per second. Each symbol can carry one or more bits.",
    task: "At 9600 baud, one bit per symbol and 10 bits per framed byte, find the maximum payload bytes per second",
  },
  zh: {
    name: "波特率",
    meaning: "每秒发送的符号数，每个符号可携带一位或多位信息。",
    task: "9600 波特，每符号 1 位，含帧开销每字节需 10 位，求每秒最多传多少个有效字节",
  },
  ja: {
    name: "ボーレート",
    meaning: "毎秒送るシンボル数です。各シンボルは 1 ビット以上を伝えられます。",
    task: "9600 ボー、1 シンボル 1 ビット、フレーム込みで 1 バイト 10 ビットのとき、毎秒の最大データバイト数を求めて",
  },
  es: {
    name: "Tasa de baudios",
    meaning: "Cuenta símbolos por segundo. Cada símbolo puede representar uno o más bits.",
    task: "A 9600 baudios con 1 bit por símbolo y 10 bits por byte con trama, calcula los bytes útiles máximos por segundo",
  },
  ko: {
    name: "보드레이트",
    meaning: "초당 전송하는 심벌 수입니다. 각 심벌에 한 비트 이상을 담을 수 있습니다.",
    task: "9600보드에서 심벌당 1비트, 프레임 포함 바이트당 10비트일 때 초당 최대 유효 바이트 수를 구해 줘",
  },
  fr: {
    name: "Rapidité de modulation",
    meaning: "Elle mesure les symboles par seconde. Un symbole peut transporter plusieurs bits.",
    task: "À 9600 bauds avec 1 bit par symbole et 10 bits par octet encadré, calcule le maximum d’octets utiles par seconde",
  },
  tags: "UART serial baudrate bps Python Arduino",
  related: ['parity-bit', 'manchester-encoding', 'uart'],
  demo: () => Math.floor(9600 * 1 / 10),
  expected: 960,
} satisfies WordDefinition
