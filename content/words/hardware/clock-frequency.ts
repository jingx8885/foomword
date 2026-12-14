import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Clock Frequency",
    meaning: "Number of clock cycles per second, the reciprocal of the period.",
    prompt: "Our {target} trace stores edge times in ns. Compute MHz from successive rising edges and flag intervals that deviate from the expected period.",
    task: "period = 20 ns → MHz",
  },
  zh: {
    name: "时钟频率",
    meaning: "每秒的时钟周期数，是周期的倒数。",
    prompt: "{target} 采集记录的边沿时间是纳秒。按相邻上升沿算出 MHz，标出周期偏离预期的区间。",
    task: "period = 20 ns → MHz",
  },
  ja: {
    name: "クロック周波数",
    meaning: "周期の逆数で毎秒のサイクル数です。",
    prompt: "{target} で立上り間隔を ns から MHz に換算し、異常周期を示してください。",
    task: "period = 20 ns → MHz",
  },
  es: {
    name: "Frecuencia de reloj",
    meaning: "Número de ciclos por segundo.",
    prompt: "Convierte en {target} intervalos entre flancos ascendentes de ns a MHz y marca desviaciones.",
    task: "period = 20 ns → MHz",
  },
  ko: {
    name: "클록 주파수",
    meaning: "초당 주기 수이며 주기의 역수예요.",
    prompt: "{target}에서 상승 에지 간격을 ns에서 MHz로 환산하고 이상 주기를 표시해 주세요.",
    task: "period = 20 ns → MHz",
  },
  fr: {
    name: "Fréquence d’horloge",
    meaning: "Nombre de cycles par seconde, inverse de la période.",
    prompt: "En {target} déduis les MHz des fronts montants en ns et relève les périodes anormales.",
    task: "period = 20 ns → MHz",
  },
  tags: "hz period mhz 时钟频率",
  related: ['timing-diagram', 'response-time', 'critical-path'],
  demo: () => {
    const periodNs = 20
    return 1000/periodNs
  },
  expected: 50,
} satisfies WordDefinition
