import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 11,
  order: 37,
  en: {
    name: "Fourier Transform",
    meaning: "Break a signal into frequency components to reveal which oscillations it contains.",
    prompt: "Identify the dominant tone in a {target} audio buffer. Convert Fourier bins to Hz using sample rate and length, and verify with a known sine wave.",
    task: "Compute the unscaled discrete Fourier transform of [1,0,−1,0] and return the four magnitudes rounded to integers",
  },
  zh: {
    name: "傅里叶变换",
    meaning: "把信号分解为各个频率分量，观察它由哪些振动叠加而成。",
    prompt: "用 {target} 找一段音频里的主频。根据采样率和点数把傅里叶频点换成 Hz，拿已知频率的正弦波校准。",
    task: "对 [1,0,−1,0] 做不缩放的离散傅里叶变换，返回四个频率分量的幅值并四舍五入到整数",
  },
  ja: {
    name: "フーリエ変換",
    meaning: "信号を周波数成分に分けて、含まれる振動を調べます。",
    prompt: "{target} で周波数ビンを Hz に直し既知の正弦波で主音を確認してください。",
    task: "[1,0,−1,0] の正規化なしの離散フーリエ変換を求め、4 個の絶対値を整数に四捨五入して返して",
  },
  es: {
    name: "Transformada de Fourier",
    meaning: "Descompone una señal en frecuencias para identificar las oscilaciones que contiene.",
    prompt: "Convierte en {target} los índices de Fourier a Hz y verifica el pico con una senoide conocida.",
    task: "Calcula la transformada discreta de Fourier de [1,0,−1,0] sin normalizar y devuelve las cuatro magnitudes redondeadas a enteros",
  },
  ko: {
    name: "푸리에 변환",
    meaning: "신호를 주파수 성분으로 분해해 어떤 진동이 들어 있는지 확인합니다.",
    prompt: "{target}로 푸리에 빈을 Hz로 변환해 알려진 사인파의 주파수를 검증해 주세요.",
    task: "[1,0,−1,0]의 이산 푸리에 변환을 정규화 없이 구하고 네 성분의 크기를 정수로 반올림해 반환해 줘",
  },
  fr: {
    name: "Transformée de Fourier",
    meaning: "On décompose un signal en fréquences pour identifier ses oscillations.",
    prompt: "En {target} convertis les indices de Fourier en Hz et contrôle le pic sur une sinusoïde connue.",
    task: "Calcule la transformée de Fourier discrète de [1,0,−1,0] sans normalisation et renvoie les quatre modules arrondis à l’entier",
  },
  tags: "Python NumPy MATLAB DSP audio frequency DFT FFT",
  related: ['convolution', 'fir-filter'],
  demo: () => {
    const samples = [1, 0, -1, 0]
    return samples.map((_sample, frequency) => {
      let real = 0
      let imaginary = 0
      samples.forEach((value, index) => {
        const angle = -2 * Math.PI * frequency * index / samples.length
        real += value * Math.cos(angle)
        imaginary += value * Math.sin(angle)
      })
      return Math.round(Math.hypot(real, imaginary))
    })
  },
  expected: [0, 2, 0, 2],
} satisfies WordDefinition
