import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 5,
  order: 11,
  en: {
    name: "Baud Rate",
    meaning: "The number of symbols sent per second. Each symbol can carry one or more bits.",
    prompt: "Estimate the time to transmit the {target} sensor log at 9600 baud. Include framing bits rather than counting payload bytes alone.",
    task: "At 9600 baud, one bit per symbol and 10 bits per framed byte, find the maximum payload bytes per second",
  },
  zh: {
    name: "波特率",
    meaning: "每秒发送的符号数，每个符号可携带一位或多位信息。",
    prompt: "用 {target} 估算 9600 波特传完传感器日志要多久。起始位和停止位都算上，不只看有效数据。",
    task: "9600 波特，每符号 1 位，含帧开销每字节需 10 位，求每秒最多传多少个有效字节",
  },
  ja: {
    name: "ボーレート",
    meaning: "毎秒送るシンボル数です。各シンボルは 1 ビット以上を伝えられます。",
    prompt: "{target} で 9600 ボーの伝送時間に開始・停止ビットも含めてください。",
    task: "9600 ボー、1 シンボル 1 ビット、フレーム込みで 1 バイト 10 ビットのとき、毎秒の最大データバイト数を求めて",
  },
  es: {
    name: "Tasa de baudios",
    meaning: "Cuenta símbolos por segundo. Cada símbolo puede representar uno o más bits.",
    prompt: "Incluye inicio y parada al estimar en {target} el envío a 9600 baudios.",
    task: "A 9600 baudios con 1 bit por símbolo y 10 bits por byte con trama, calcula los bytes útiles máximos por segundo",
  },
  ko: {
    name: "보드레이트",
    meaning: "초당 전송하는 심벌 수입니다. 각 심벌에 한 비트 이상을 담을 수 있습니다.",
    prompt: "{target}로 9600보 전송 시간을 계산할 때 시작과 정지 비트를 포함해 주세요.",
    task: "9600보드에서 심벌당 1비트, 프레임 포함 바이트당 10비트일 때 초당 최대 유효 바이트 수를 구해 줘",
  },
  fr: {
    name: "Rapidité de modulation",
    meaning: "Elle mesure les symboles par seconde. Un symbole peut transporter plusieurs bits.",
    prompt: "En {target} estime le temps à 9600 bauds en incluant début et arrêt.",
    task: "À 9600 bauds avec 1 bit par symbole et 10 bits par octet encadré, calcule le maximum d’octets utiles par seconde",
  },
  tags: "UART serial baudrate bps Python Arduino",
  related: ['parity-bit', 'manchester-encoding', 'uart'],
  demo: () => Math.floor(9600 * 1 / 10),
  expected: 960,
} satisfies WordDefinition
