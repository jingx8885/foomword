import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 10,
  order: 20,
  en: {
    name: "Binary Counter",
    meaning: "Count clock pulses in a fixed number of bits and wrap to zero on overflow.",
    prompt: "Fix the {target} three-bit display counter so it wraps from seven to zero and never produces a fourth bit.",
    task: "Start a 3-bit up-counter at 6. Return its decimal values after each of four clocks",
  },
  zh: {
    name: "二进制计数器",
    meaning: "用固定位宽统计时钟脉冲，溢出时回到零。",
    prompt: "{target} 三位二进制显示计数器到 7 之后要回到 0，不能冒出第四位。",
    task: "3 位递增计数器初值为 6，返回随后四拍各自的十进制计数值",
  },
  ja: {
    name: "バイナリカウンター",
    meaning: "固定ビット数でクロックを数え、あふれるとゼロに戻ります。",
    prompt: "{target} の 3 ビット計数器を 7 から 0 に戻してください。",
    task: "初期値 6 の 3 ビットアップカウンターで、続く 4 クロック後の各値を十進数で返して",
  },
  es: {
    name: "Contador binario",
    meaning: "Cuenta pulsos con un número fijo de bits y vuelve a cero al desbordarse.",
    prompt: "En {target} haz que el contador de tres bits vuelva de siete a cero.",
    task: "Inicia un contador ascendente de 3 bits en 6 y devuelve sus valores decimales después de cada uno de cuatro pulsos",
  },
  ko: {
    name: "이진 카운터",
    meaning: "고정된 비트 수로 펄스를 세고 넘치면 0으로 돌아갑니다.",
    prompt: "{target} 3비트 카운터가 7에서 0으로 순환하게 해 주세요.",
    task: "초깃값 6인 3비트 업 카운터의 다음 네 클록별 값을 10진수로 반환해 줘",
  },
  fr: {
    name: "Compteur binaire",
    meaning: "Il compte les impulsions sur un nombre fixe de bits et revient à zéro en cas de débordement.",
    prompt: "En {target} fais revenir le compteur trois bits de sept à zéro.",
    task: "Démarre un compteur croissant de 3 bits à 6 et donne sa valeur décimale après chacun des quatre tops suivants",
  },
  tags: "Verilog VHDL FPGA RTL digital overflow",
  related: ['clock-divider', 'timer-prescaler'],
  demo: () => Array.from({ length: 4 }, (_value, index) => (6 + index + 1) % 8),
  expected: [7, 0, 1, 2],
} satisfies WordDefinition
