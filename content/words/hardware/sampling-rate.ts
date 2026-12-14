import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 2,
  order: 40,
  en: {
    name: "Sampling Rate",
    meaning: "The number of measurements taken each second determines the spacing between samples.",
    prompt: "The {target} waveform shifts over long recordings. Derive each timestamp from the sample index and rate rather than summing rounded intervals.",
    task: "At 8 kHz, return the first five sample times in microseconds, starting at zero",
  },
  zh: {
    name: "采样率",
    meaning: "每秒采集的样本数量决定了相邻采样点之间的时间间隔。",
    prompt: "{target} 长录音波形越往后越偏。每个时间戳用采样序号除以采样率计算，不要反复累加舍入后的间隔。",
    task: "采样率为 8 kHz，从零时刻开始，返回前五个采样时刻，单位微秒",
  },
  ja: {
    name: "サンプリング周波数",
    meaning: "毎秒の測定回数でサンプル間隔が決まります。",
    prompt: "{target} の時刻は丸めた間隔を足さず標本番号と周波数から計算してください。",
    task: "8 kHz で時刻 0 から最初の 5 回のサンプリング時刻を µs で返して",
  },
  es: {
    name: "Frecuencia de muestreo",
    meaning: "El número de medidas por segundo determina el intervalo entre muestras.",
    prompt: "Calcula en {target} los tiempos por índice y frecuencia sin acumular intervalos redondeados.",
    task: "A 8 kHz devuelve los cinco primeros instantes de muestreo en µs desde cero",
  },
  ko: {
    name: "샘플링 주파수",
    meaning: "초당 측정 횟수가 샘플 사이의 시간 간격을 결정합니다.",
    prompt: "{target}에서 반올림 간격 누적 대신 샘플 번호와 주파수로 시간을 계산해 주세요.",
    task: "8 kHz에서 0부터 첫 다섯 샘플 시각을 µs로 반환해 줘",
  },
  fr: {
    name: "Fréquence d’échantillonnage",
    meaning: "Le nombre de mesures par seconde détermine l’intervalle entre échantillons.",
    prompt: "En {target} calcule les instants par indice et fréquence sans additionner les intervalles arrondis.",
    task: "À 8 kHz, renvoie les cinq premiers instants d’échantillonnage en µs à partir de zéro",
  },
  tags: "ADC sensor audio sample rate Hz Python DSP",
  related: ['adc', 'dac', 'bit-depth', 'oversampling', 'i2s', 'dma'],
  demo: () => {
    const interval = 1_000_000 / 8000
    return Array.from({ length: 5 }, (_value, index) => index * interval)
  },
  expected: [0, 125, 250, 375, 500],
} satisfies WordDefinition
