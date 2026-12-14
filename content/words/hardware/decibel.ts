import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 8,
  order: 49,
  en: {
    name: "Decibel",
    meaning: "A logarithmic scale expresses a power ratio as ten times its base-10 logarithm.",
    prompt: "The {target} audio report applies amplitude conversion to power ratios. Switch to 10 log10 for power and test unity and a tenfold increase.",
    task: "Convert the power ratios [0.1,1,10,100] to gains in dB",
  },
  zh: {
    name: "分贝",
    meaning: "用对数刻度表示功率比，分贝数为功率比的常用对数乘以 10。",
    prompt: "{target} 音频报表把功率比当幅度比换算了。功率改用 10 log10，测试比值为 1 和 10 的情况。",
    task: "把功率比 [0.1,1,10,100] 换算为增益，单位 dB",
  },
  ja: {
    name: "デシベル",
    meaning: "電力比を常用対数にして 10 倍した値で表す対数尺度です。",
    prompt: "{target} の電力比を 10 log10 で換算し 1 と 10 で確認してください。",
    task: "電力比 [0.1,1,10,100] を dB 単位のゲインに換算して",
  },
  es: {
    name: "Decibelio",
    meaning: "Es una escala logarítmica que expresa una relación de potencias como diez veces su logaritmo decimal.",
    prompt: "En {target} convierte potencia con 10 log10 y prueba razones 1 y 10.",
    task: "Convierte las relaciones de potencia [0.1,1,10,100] en ganancias en dB",
  },
  ko: {
    name: "데시벨",
    meaning: "전력비의 상용로그에 10을 곱해 나타내는 로그 척도입니다.",
    prompt: "{target} 전력비에 10 log10을 적용하고 1과 10을 확인해 주세요.",
    task: "전력비 [0.1,1,10,100]을 dB 단위의 이득으로 변환해 줘",
  },
  fr: {
    name: "Décibel",
    meaning: "Cette échelle exprime un rapport de puissances par dix fois son logarithme décimal.",
    prompt: "En {target} convertis le rapport de puissance par 10 log10 et teste 1 et 10.",
    task: "Convertis les rapports de puissance [0.1,1,10,100] en gains en dB",
  },
  tags: "dB gain power signal audio DSP logarithm",
  related: ['entropy', 'logarithm', 'root-mean-square'],
  demo: () => [0.1, 1, 10, 100].map(ratio => 10 * Math.log10(ratio)),
  expected: [-10, 0, 10, 20],
} satisfies WordDefinition
