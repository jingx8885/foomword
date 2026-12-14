import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 8,
  order: 49,
  en: {
    name: "Decibel",
    meaning: "A logarithmic scale expresses a power ratio as ten times its base-10 logarithm.",
    task: "Convert the power ratios [0.1,1,10,100] to gains in dB",
  },
  zh: {
    name: "分贝",
    meaning: "用对数刻度表示功率比，分贝数为功率比的常用对数乘以 10。",
    task: "把功率比 [0.1,1,10,100] 换算为增益，单位 dB",
  },
  ja: {
    name: "デシベル",
    meaning: "電力比を常用対数にして 10 倍した値で表す対数尺度です。",
    task: "電力比 [0.1,1,10,100] を dB 単位のゲインに換算して",
  },
  es: {
    name: "Decibelio",
    meaning: "Es una escala logarítmica que expresa una relación de potencias como diez veces su logaritmo decimal.",
    task: "Convierte las relaciones de potencia [0.1,1,10,100] en ganancias en dB",
  },
  ko: {
    name: "데시벨",
    meaning: "전력비의 상용로그에 10을 곱해 나타내는 로그 척도입니다.",
    task: "전력비 [0.1,1,10,100]을 dB 단위의 이득으로 변환해 줘",
  },
  fr: {
    name: "Décibel",
    meaning: "Cette échelle exprime un rapport de puissances par dix fois son logarithme décimal.",
    task: "Convertis les rapports de puissance [0.1,1,10,100] en gains en dB",
  },
  tags: "dB gain power signal audio DSP logarithm",
  related: ['entropy', 'logarithm', 'root-mean-square'],
  demo: () => [0.1, 1, 10, 100].map(ratio => 10 * Math.log10(ratio)),
  expected: [-10, 0, 10, 20],
} satisfies WordDefinition
