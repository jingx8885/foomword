import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 4,
  order: 40,
  en: {
    name: "Monte Carlo Simulation",
    meaning: "Estimate a quantity by combining results from repeated random samples.",
    task: "Estimate π as four times the fraction of these fixed unit-square samples inside the origin-centered unit circle: (0.2,0.6), (0.9,0.9), (0.7,0.3), (0.5,0.8)",
  },
  zh: {
    name: "蒙特卡洛模拟",
    meaning: "反复随机抽样，汇总每次的结果来估计目标量。",
    task: "使用单位正方形中的固定样本 (0.2,0.6)、(0.9,0.9)、(0.7,0.3)、(0.5,0.8)，将落入原点为圆心的单位圆内的比例乘以 4 来估计 π",
  },
  ja: {
    name: "モンテカルロ法",
    meaning: "無作為に繰り返し抽出した標本の結果をまとめて値を推定します。",
    task: "単位正方形内の固定標本 (0.2,0.6), (0.9,0.9), (0.7,0.3), (0.5,0.8) で原点中心の単位円に入る割合を 4 倍して π を推定して",
  },
  es: {
    name: "Simulación de Montecarlo",
    meaning: "Estima una cantidad combinando los resultados de muestreos aleatorios repetidos.",
    task: "Estima π multiplicando por cuatro la fracción de muestras fijas del cuadrado unidad que caen en el círculo unidad centrado en el origen: (0.2,0.6), (0.9,0.9), (0.7,0.3), (0.5,0.8)",
  },
  ko: {
    name: "몬테카를로 시뮬레이션",
    meaning: "여러 번 무작위로 표본을 뽑아 결과를 합쳐 값을 추정합니다.",
    task: "단위 정사각형의 고정 표본 (0.2,0.6), (0.9,0.9), (0.7,0.3), (0.5,0.8) 중 원점 중심 단위원에 들어가는 비율을 4배 해서 π를 추정해 줘",
  },
  fr: {
    name: "Simulation de Monte-Carlo",
    meaning: "On estime une quantité en combinant des résultats de tirages aléatoires répétés.",
    task: "Parmi les points fixes du carré unité (0.2,0.6), (0.9,0.9), (0.7,0.3), (0.5,0.8), multiplie par quatre la proportion située dans le disque unité centré à l’origine pour estimer π",
  },
  tags: "Python R NumPy random sampling simulation probability",
  related: ['numerical-integration', 'expected-value'],
  demo: () => {
    const samples = [[0.2, 0.6], [0.9, 0.9], [0.7, 0.3], [0.5, 0.8]]
    const inside = samples.filter(([left, top]) => left ** 2 + top ** 2 <= 1)
    return 4 * inside.length / samples.length
  },
  expected: 3,
} satisfies WordDefinition
