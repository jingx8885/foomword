import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 7,
  order: 21,
  en: {
    name: "Clock Divider",
    meaning: "Generate a slower periodic signal by counting cycles of a faster clock.",
    task: "A signal toggles every 5 input cycles at 20 MHz. Return its output frequency in MHz",
  },
  zh: {
    name: "时钟分频器",
    meaning: "通过统计较快时钟的周期，生成频率较低的周期信号。",
    task: "输入时钟为 20 MHz，输出信号每 5 个输入周期翻转一次，求输出频率，单位 MHz",
  },
  ja: {
    name: "クロック分周器",
    meaning: "速いクロックの周期を数えて、より遅い周期信号を作ります。",
    task: "20 MHz の入力 5 周期ごとに出力を反転するとき、出力周波数を MHz で求めて",
  },
  es: {
    name: "Divisor de frecuencia",
    meaning: "Cuenta ciclos de un reloj rápido para generar una señal periódica más lenta.",
    task: "Si la salida conmuta cada 5 ciclos de entrada a 20 MHz, calcula su frecuencia en MHz",
  },
  ko: {
    name: "클록 분주기",
    meaning: "빠른 클록의 주기를 세어 더 느린 주기 신호를 만듭니다.",
    task: "20 MHz 입력 5주기마다 출력이 반전될 때 출력 주파수를 MHz로 구해 줘",
  },
  fr: {
    name: "Diviseur de fréquence",
    meaning: "Le comptage des cycles d’une horloge rapide produit un signal périodique plus lent.",
    task: "Si la sortie bascule tous les 5 cycles d’une entrée à 20 MHz, calcule sa fréquence en MHz",
  },
  tags: "FPGA Verilog RTL frequency clock VHDL",
  related: ['binary-counter', 'timer-prescaler'],
  demo: () => 20 / (5 * 2),
  expected: 2,
} satisfies WordDefinition
