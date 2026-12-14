import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 5,
  order: 44,
  en: {
    name: "FIR Filter",
    meaning: "A finite impulse response filter combines a fixed number of recent samples using weights.",
    task: "Filter [4,8,0,4] using weights [0.25,0.5,0.25] from the newest to the oldest sample. Use zeros before the first sample",
  },
  zh: {
    name: "有限冲激响应滤波器",
    meaning: "有限冲激响应滤波器对最近固定数量的采样值加权求和。",
    task: "对 [4,8,0,4] 滤波，从新到旧使用权重 [0.25,0.5,0.25]，初始缺失样本补零，返回全部输出",
  },
  ja: {
    name: "FIR フィルター",
    meaning: "一定数の直近サンプルに重みを掛けて足し合わせるフィルターです。",
    task: "[4,8,0,4] に新しい順の重み [0.25,0.5,0.25] を適用して。最初のサンプルより前はゼロとして全出力を返して",
  },
  es: {
    name: "Filtro FIR",
    meaning: "Un filtro de respuesta finita al impulso pondera y suma una cantidad fija de muestras recientes.",
    task: "Filtra [4,8,0,4] con pesos [0.25,0.5,0.25] de la muestra más reciente a la más antigua. Usa ceros antes de la primera muestra",
  },
  ko: {
    name: "FIR 필터",
    meaning: "최근의 일정한 수의 샘플에 가중치를 곱해 합산하는 필터입니다.",
    task: "[4,8,0,4]에 최신순으로 가중치 [0.25,0.5,0.25]를 적용하고 첫 샘플 이전은 0으로 채워 모든 출력을 반환해 줘",
  },
  fr: {
    name: "Filtre FIR",
    meaning: "Un filtre à réponse impulsionnelle finie pondère et additionne un nombre fixe d’échantillons récents.",
    task: "Filtre [4,8,0,4] avec les poids [0.25,0.5,0.25] du plus récent au plus ancien. Utilise des zéros avant le premier échantillon",
  },
  tags: "DSP signal processing finite impulse response convolution C Python",
  related: ['convolution', 'fourier-transform', 'rc-time-constant', 'low-pass-filter'],
  demo: () => {
    const samples = [4, 8, 0, 4]
    const taps = [0.25, 0.5, 0.25]
    return samples.map((_sample, index) =>
      taps.reduce((sum, weight, lag) => sum + weight * (samples[index - lag] ?? 0), 0))
  },
  expected: [1, 4, 5, 3],
} satisfies WordDefinition
