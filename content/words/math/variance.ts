import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 4,
  order: 21,
  en: {
    name: "Variance",
    meaning: "Population variance measures spread by averaging the squared distances from the mean.",
    task: "Compute the population variance of [2,4,4,6]",
  },
  zh: {
    name: "方差",
    meaning: "总体方差是各个数与均值之差的平方的平均值，用来衡量离散程度。",
    task: "计算 [2,4,4,6] 的总体方差",
  },
  ja: {
    name: "分散",
    meaning: "母分散は、平均値からの差の二乗を平均してばらつきを表します。",
    task: "[2,4,4,6] の母分散を求めて",
  },
  es: {
    name: "Varianza",
    meaning: "La varianza poblacional mide la dispersión promediando los cuadrados de las desviaciones respecto a la media.",
    task: "Calcula la varianza poblacional de [2,4,4,6]",
  },
  ko: {
    name: "분산",
    meaning: "모분산은 각 값과 평균의 차이를 제곱해 평균한 값으로 흩어진 정도를 나타냅니다.",
    task: "[2,4,4,6]의 모분산을 구해 줘",
  },
  fr: {
    name: "Variance",
    meaning: "La variance d’une population mesure la dispersion par la moyenne des carrés des écarts à la moyenne.",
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
