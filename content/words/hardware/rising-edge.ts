import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 9,
  order: 5,
  en: {
    name: "Rising Edge",
    meaning: "A transition from low to high can trigger a counter, a register or an interrupt.",
    task: "Find the zero-based indices at which 00110101 changes from 0 to 1",
  },
  zh: {
    name: "上升沿",
    meaning: "信号从低变高的瞬间，可触发计数器、寄存器或中断。",
    task: "找出 00110101 从 0 变为 1 的位置，索引从 0 开始",
  },
  ja: {
    name: "立ち上がりエッジ",
    meaning: "信号が低から高に変わる瞬間にカウンターや割り込みを動かせます。",
    task: "00110101 が 0 から 1 に変わる位置を 0 始まりで返して",
  },
  es: {
    name: "Flanco de subida",
    meaning: "El paso de nivel bajo a alto puede activar un contador, un registro o una interrupción.",
    task: "Busca los índices desde 0 donde 00110101 pasa de 0 a 1",
  },
  ko: {
    name: "상승 에지",
    meaning: "신호가 낮음에서 높음으로 바뀌는 순간에 카운터나 인터럽트를 작동시킬 수 있습니다.",
    task: "00110101에서 0이 1로 바뀌는 위치를 인덱스 0부터 찾아 줘",
  },
  fr: {
    name: "Front montant",
    meaning: "Le passage du niveau bas au niveau haut peut déclencher un compteur, un registre ou une interruption.",
    task: "Trouve les indices à partir de 0 où 00110101 passe de 0 à 1",
  },
  tags: "Verilog SystemVerilog VHDL posedge clock signal",
  related: ['gpio', 'pull-up-resistor', 'button-debouncing'],
  demo: () => {
    const bits = '00110101'
    return [...bits].flatMap((bit, index) => bits[index - 1] === '0' && bit === '1' ? [index] : [])
  },
  expected: [2, 5, 7],
} satisfies WordDefinition
