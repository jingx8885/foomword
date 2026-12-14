import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 6,
  order: 39,
  en: {
    name: "Normal Distribution",
    meaning: "A bell-shaped probability distribution whose mean sets its center and standard deviation sets its spread.",
    task: "Evaluate the standard normal probability density at [−1,0,1] and round each value to four decimals",
  },
  zh: {
    name: "正态分布",
    meaning: "一种钟形概率分布，均值确定中心，标准差决定分布有多宽。",
    task: "求标准正态分布在 [−1,0,1] 处的概率密度，各保留四位小数",
  },
  ja: {
    name: "正規分布",
    meaning: "平均が中心を、標準偏差が広がりを決める釣り鐘型の確率分布です。",
    task: "標準正規分布の [−1,0,1] における確率密度を小数第 4 位まで丸めて返して",
  },
  es: {
    name: "Distribución normal",
    meaning: "Es una distribución de probabilidad en forma de campana, centrada en la media y de anchura determinada por la desviación estándar.",
    task: "Evalúa la densidad normal estándar en [−1,0,1] y redondea a cuatro decimales",
  },
  ko: {
    name: "정규 분포",
    meaning: "평균이 중심을, 표준편차가 퍼진 정도를 정하는 종 모양의 확률 분포입니다.",
    task: "표준 정규 분포의 [−1,0,1]에서의 확률 밀도를 소수점 넷째 자리까지 반올림해 줘",
  },
  fr: {
    name: "Loi normale",
    meaning: "Une distribution en cloche dont la moyenne fixe le centre et l’écart type la dispersion.",
    task: "Évalue la densité normale centrée réduite en [−1,0,1] et arrondis à quatre décimales",
  },
  tags: "Python SciPy R Gaussian statistics PDF probability",
  related: ['z-score', 'standard-deviation'],
  demo: () => [-1, 0, 1].map(point => {
    const density = Math.exp(-0.5 * point ** 2) / Math.sqrt(2 * Math.PI)
    return Number(density.toFixed(4))
  }),
  expected: [0.242, 0.3989, 0.242],
} satisfies WordDefinition
