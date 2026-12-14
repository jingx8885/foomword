import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 7,
  order: 46,
  en: {
    name: "Root Mean Square",
    meaning: "Square the samples, average them and take the square root to measure typical signal magnitude.",
    prompt: "The {target} audio meter reads silence on symmetric waves. Use RMS instead of signed mean and test a waveform with equal positive and negative peaks.",
    task: "Compute the RMS level of audio samples [−3,4,3,−4] rounded to three decimals",
  },
  zh: {
    name: "均方根",
    meaning: "先平方、再求平均、最后开平方，用于衡量信号的有效幅度。",
    prompt: "{target} 电平表遇到正负对称波形就显示静音。改成算均方根，拿正负峰值相同的波形验证。",
    task: "计算音频样本 [−3,4,3,−4] 的均方根，保留三位小数",
  },
  ja: {
    name: "二乗平均平方根",
    meaning: "標本を二乗して平均し、平方根を取って信号の大きさを表します。",
    prompt: "{target} の音量計を実効値に変え対称波形でもゼロにならないか確認してください。",
    task: "音声標本 [−3,4,3,−4] の実効値を小数第 3 位まで丸めて返して",
  },
  es: {
    name: "Media cuadrática",
    meaning: "La raíz del promedio de los cuadrados de las muestras mide la magnitud de la señal.",
    prompt: "En {target} usa RMS en lugar de media con signo y prueba una onda simétrica.",
    task: "Calcula el nivel RMS de las muestras de audio [−3,4,3,−4] y redondea a tres decimales",
  },
  ko: {
    name: "제곱평균제곱근",
    meaning: "신호 표본을 제곱해 평균을 구한 뒤 제곱근을 취해 크기를 측정합니다.",
    prompt: "{target} 레벨 미터에 RMS를 적용하고 대칭 파형이 무음으로 보이지 않는지 확인해 주세요.",
    task: "오디오 표본 [−3,4,3,−4]의 RMS를 구해 소수점 셋째 자리까지 반올림해 줘",
  },
  fr: {
    name: "Moyenne quadratique",
    meaning: "La racine de la moyenne des carrés des échantillons mesure l’amplitude efficace du signal.",
    prompt: "En {target} utilise la valeur efficace au lieu de la moyenne signée et teste une onde symétrique.",
    task: "Calcule le niveau RMS des échantillons audio [−3,4,3,−4] à trois décimales",
  },
  tags: "RMS Python MATLAB NumPy DSP audio signal processing",
  related: ['entropy', 'logarithm', 'decibel'],
  demo: () => {
    const samples = [-3, 4, 3, -4]
    const squares = samples.reduce((total, value) => total + value ** 2, 0)
    return Number(Math.sqrt(squares / samples.length).toFixed(3))
  },
  expected: 3.536,
} satisfies WordDefinition
