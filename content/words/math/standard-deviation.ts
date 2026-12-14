import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 3,
  order: 22,
  en: {
    name: "Standard Deviation",
    meaning: "The square root of variance expresses spread in the same units as the data.",
    task: "Find the population standard deviation of packet delays [6,10,6,10] ms",
  },
  zh: {
    name: "标准差",
    meaning: "方差开平方后得到标准差，用原数据的单位描述波动大小。",
    task: "计算数据包延迟 [6,10,6,10] 毫秒的总体标准差",
  },
  ja: {
    name: "標準偏差",
    meaning: "分散の平方根を取り、元のデータと同じ単位でばらつきを表します。",
    task: "パケット遅延 [6,10,6,10] ms の母標準偏差を求めて",
  },
  es: {
    name: "Desviación estándar",
    meaning: "La raíz cuadrada de la varianza mide la dispersión en las mismas unidades que los datos.",
    task: "Calcula la desviación estándar poblacional de los retardos de paquetes [6,10,6,10] ms",
  },
  ko: {
    name: "표준편차",
    meaning: "분산의 제곱근으로, 데이터와 같은 단위로 흩어진 정도를 표현합니다.",
    task: "패킷 지연 [6,10,6,10] ms의 모표준편차를 구해 줘",
  },
  fr: {
    name: "Écart type",
    meaning: "La racine carrée de la variance donne une dispersion dans l’unité des données.",
    task: "Calcule l’écart type de la population des délais de paquets [6,10,6,10] ms",
  },
  tags: "Python NumPy SQL R statistics stddev sigma",
  related: ['arithmetic-mean', 'median', 'variance', 'z-score', 'normal-distribution'],
  demo: () => {
    const data = [6, 10, 6, 10]
    const mean = data.reduce((sum, value) => sum + value, 0) / data.length
    const variance = data.reduce((sum, value) => sum + (value - mean) ** 2, 0) / data.length
    return Math.sqrt(variance)
  },
  expected: 2,
} satisfies WordDefinition
