import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 8,
  order: 13,
  en: {
    name: "Timer Prescaler",
    meaning: "Divide the input clock before it reaches a timer to make each count last longer.",
    prompt: "Our {target} timer runs too fast after changing the clock. Recalculate tick frequency from the prescaler and check the register’s off-by-one convention.",
    task: "With a 16 MHz clock and division by 64, calculate how many timer ticks fit in 1 ms",
  },
  zh: {
    name: "定时器预分频器",
    meaning: "先对输入时钟分频，再送到定时器，延长每次计数的时间。",
    prompt: "{target} 换主频后定时器跑快了。按预分频系数重算计数频率，检查寄存器写的是分频值还是分频值减一。",
    task: "时钟为 16 MHz，预分频系数为 64，求 1 ms 内的定时器计数次数",
  },
  ja: {
    name: "タイマー分周器",
    meaning: "タイマーに入るクロックを分周し、カウント間隔を長くします。",
    prompt: "{target} で分周後の周波数を求めレジスタ値の 1 の差を確認してください。",
    task: "16 MHz のクロックを 64 分周したときの 1 ms あたりのタイマーカウント数を求めて",
  },
  es: {
    name: "Preescalador de temporizador",
    meaning: "Divide el reloj de entrada para alargar el intervalo entre cuentas del temporizador.",
    prompt: "Recalcula en {target} la frecuencia del temporizador y comprueba si el registro usa divisor menos uno.",
    task: "Calcula los pulsos del temporizador en 1 ms con un reloj de 16 MHz dividido por 64",
  },
  ko: {
    name: "타이머 프리스케일러",
    meaning: "입력 클록을 나눠 타이머 한 틱의 시간을 늘립니다.",
    prompt: "{target} 타이머 분주 후 주파수와 레지스터의 1 차이를 확인해 주세요.",
    task: "16 MHz 클록을 64분주했을 때 1 ms 동안의 타이머 틱 수를 구해 줘",
  },
  fr: {
    name: "Prédiviseur de minuterie",
    meaning: "La division de l’horloge d’entrée allonge l’intervalle entre deux incréments.",
    prompt: "En {target} recalcule la fréquence et vérifie si le registre attend le diviseur moins un.",
    task: "Calcule le nombre de tops en 1 ms avec une horloge de 16 MHz divisée par 64",
  },
  tags: "Arduino embedded C timer clock MCU",
  related: ['pwm', 'duty-cycle', 'binary-counter', 'clock-divider'],
  demo: () => 16_000_000 / 64 / 1000,
  expected: 250,
} satisfies WordDefinition
