import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 4,
  order: 21,
  en: {
    name: "Variance",
    meaning: "Population variance measures spread by averaging the squared distances from the mean.",
    prompt: "Two production lines have the same average fill but different reject rates. Compute population variance per full batch in {target} and flag which line has the wider spread.",
    task: "Compute the population variance of [2,4,4,6]",
  },
  zh: {
    name: "方差",
    meaning: "总体方差是各个数与均值之差的平方的平均值，用来衡量离散程度。",
    prompt: "两条灌装线的平均量一样，次品率却相差很大。用 {target} 按完整批次算总体方差，帮我找出哪条线的灌装量波动更大。",
    task: "计算 [2,4,4,6] 的总体方差",
  },
  ja: {
    name: "分散",
    meaning: "母分散は、平均値からの差の二乗を平均してばらつきを表します。",
    prompt: "充填量の平均が同じなのに不良率が違います。{target} で全数記録からロットごとの母分散を計算し、ばらつきの大きいラインを特定してください。",
    task: "[2,4,4,6] の母分散を求めて",
  },
  es: {
    name: "Varianza",
    meaning: "La varianza poblacional mide la dispersión promediando los cuadrados de las desviaciones respecto a la media.",
    prompt: "Dos líneas tienen el mismo llenado medio y distinto rechazo. Calcula la varianza poblacional por lote completo en {target} e identifica la línea con mayor dispersión.",
    task: "Calcula la varianza poblacional de [2,4,4,6]",
  },
  ko: {
    name: "분산",
    meaning: "모분산은 각 값과 평균의 차이를 제곱해 평균한 값으로 흩어진 정도를 나타냅니다.",
    prompt: "두 라인의 평균 충전량은 같은데 불량률이 달라요. {target}로 배치 전체의 모분산을 구해서 어느 라인의 편차가 더 큰지 찾아 주세요.",
    task: "[2,4,4,6]의 모분산을 구해 줘",
  },
  fr: {
    name: "Variance",
    meaning: "La variance d’une population mesure la dispersion par la moyenne des carrés des écarts à la moyenne.",
    prompt: "Deux lignes ont le même remplissage moyen mais des taux de rebut différents. Calcule la variance de chaque lot complet en {target} et repère la ligne la plus dispersée.",
    task: "Calcule la variance de la population [2,4,4,6]",
  },
  tags: "SQL Python NumPy R statistics population dispersion",
  related: ['arithmetic-mean', 'median', 'standard-deviation'],
  demo: () => {
    const data = [2, 4, 4, 6]
    const mean = data.reduce((sum, value) => sum + value, 0) / data.length
    return data.reduce((sum, value) => sum + (value - mean) ** 2, 0) / data.length
  },
  expected: 2,
} satisfies WordDefinition
