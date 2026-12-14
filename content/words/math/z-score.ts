import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 5,
  order: 23,
  en: {
    name: "Z-Score",
    meaning: "Express how far a value lies above or below the mean in standard deviations.",
    task: "Standardize scores [60,80,90] using mean 80 and standard deviation 10",
  },
  zh: {
    name: "标准分数",
    meaning: "用标准差为单位，表示数值高于或低于平均值的程度。",
    task: "用平均值 80 和标准差 10 标准化分数 [60,80,90]",
  },
  ja: {
    name: "標準得点",
    meaning: "平均より上か下か、その差が標準偏差の何倍かを示します。",
    task: "平均 80、標準偏差 10 を使って得点 [60,80,90] を標準化して",
  },
  es: {
    name: "Puntuación Z",
    meaning: "Indica cuántas desviaciones estándar por encima o por debajo de la media se sitúa un dato.",
    task: "Estandariza [60,80,90] con media 80 y desviación estándar 10",
  },
  ko: {
    name: "표준 점수",
    meaning: "평균에서 위나 아래로 표준편차의 몇 배만큼 떨어졌는지 나타냅니다.",
    task: "평균 80과 표준편차 10으로 점수 [60,80,90]을 표준화해 줘",
  },
  fr: {
    name: "Score Z",
    meaning: "Le score indique à combien d’écarts types une valeur se trouve au-dessus ou au-dessous de la moyenne.",
    task: "Standardise les scores [60,80,90] avec une moyenne de 80 et un écart type de 10",
  },
  tags: "Python SciPy pandas statistics standardization outlier",
  related: ['normal-distribution', 'standard-deviation'],
  demo: () => [60, 80, 90].map(score => (score - 80) / 10),
  expected: [-2, 0, 1],
} satisfies WordDefinition
