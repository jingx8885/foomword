import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 5,
  order: 23,
  en: {
    name: "Z-Score",
    meaning: "Express how far a value lies above or below the mean in standard deviations.",
    prompt: "Large stores trigger nearly every traffic alert. Can you score each store against its own baseline in {target} using a z-score and handle a zero standard deviation explicitly?",
    task: "Standardize scores [60,80,90] using mean 80 and standard deviation 10",
  },
  zh: {
    name: "标准分数",
    meaning: "用标准差为单位，表示数值高于或低于平均值的程度。",
    prompt: "流量告警几乎全是大门店触发的。帮我用 {target} 按各店自己的历史基线算 Z 分数，过去流量完全不变的门店要单独处理。",
    task: "用平均值 80 和标准差 10 标准化分数 [60,80,90]",
  },
  ja: {
    name: "標準得点",
    meaning: "平均より上か下か、その差が標準偏差の何倍かを示します。",
    prompt: "大規模店ばかりでアラートが出ます。{target} で店舗ごとの過去の実績から Z スコアを計算し、標準偏差がゼロの店舗も扱ってください。",
    task: "平均 80、標準偏差 10 を使って得点 [60,80,90] を標準化して",
  },
  es: {
    name: "Puntuación Z",
    meaning: "Indica cuántas desviaciones estándar por encima o por debajo de la media se sitúa un dato.",
    prompt: "Las tiendas grandes disparan todas las alertas. Calcula en {target} la puntuación z de cada tienda respecto a su historial y trata el caso de desviación cero.",
    task: "Estandariza [60,80,90] con media 80 y desviación estándar 10",
  },
  ko: {
    name: "표준 점수",
    meaning: "평균에서 위나 아래로 표준편차의 몇 배만큼 떨어졌는지 나타냅니다.",
    prompt: "대형 매장에만 알림이 몰려요. {target}로 매장별 과거 기록을 기준으로 Z점수를 계산하고 표준편차가 0인 경우도 처리해 주세요.",
    task: "평균 80과 표준편차 10으로 점수 [60,80,90]을 표준화해 줘",
  },
  fr: {
    name: "Score Z",
    meaning: "Le score indique à combien d’écarts types une valeur se trouve au-dessus ou au-dessous de la moyenne.",
    prompt: "Les grandes boutiques déclenchent presque toutes les alertes. Calcule en {target} un score z par boutique à partir de son historique et traite les écarts types nuls.",
    task: "Standardise les scores [60,80,90] avec une moyenne de 80 et un écart type de 10",
  },
  tags: "Python SciPy pandas statistics standardization outlier",
  related: ['normal-distribution', 'standard-deviation'],
  demo: () => [60, 80, 90].map(score => (score - 80) / 10),
  expected: [-2, 0, 1],
} satisfies WordDefinition
