import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 1,
  order: 19,
  en: {
    name: "Arithmetic Mean",
    meaning: "Add the observations and divide by their count to find their average.",
    task: "Compute the average page load time in ms for [80,110,90,120]",
  },
  zh: {
    name: "算术平均数",
    meaning: "所有观测值相加，再除以观测值的数量。",
    task: "页面加载耗时为 [80,110,90,120] 毫秒，求平均耗时",
  },
  ja: {
    name: "算術平均",
    meaning: "観測値の合計を個数で割って平均を求めます。",
    task: "ページ読み込み時間 [80,110,90,120] ms の平均を求めて",
  },
  es: {
    name: "Media aritmética",
    meaning: "Suma los datos y divide el resultado por su cantidad.",
    task: "Calcula el tiempo medio de carga de página en ms para [80,110,90,120]",
  },
  ko: {
    name: "산술 평균",
    meaning: "관측값을 전부 더한 뒤 개수로 나눠 평균을 구합니다.",
    task: "페이지 로드 시간 [80,110,90,120] ms의 평균을 구해 줘",
  },
  fr: {
    name: "Moyenne arithmétique",
    meaning: "On divise la somme des observations par leur nombre.",
    task: "Calcule le temps moyen de chargement en ms pour [80,110,90,120]",
  },
  tags: "SQL AVG Python pandas R statistics average",
  related: ['median', 'variance', 'standard-deviation'],
  demo: () => {
    const timings = [80, 110, 90, 120]
    return timings.reduce((sum, time) => sum + time, 0) / timings.length
  },
  expected: 100,
} satisfies WordDefinition
