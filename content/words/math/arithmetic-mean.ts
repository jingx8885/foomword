import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 1,
  order: 19,
  en: {
    name: "Arithmetic Mean",
    meaning: "Add the observations and divide by their count to find their average.",
    prompt: "The weekly load-time average changes when we repartition logs. Fix the {target} aggregation so the arithmetic mean uses total time and request count, then test two shards with unequal traffic.",
    task: "Compute the average page load time in ms for [80,110,90,120]",
  },
  zh: {
    name: "算术平均数",
    meaning: "所有观测值相加，再除以观测值的数量。",
    prompt: "日志分片一变，每周平均加载时间也变了。检查 {target} 聚合逻辑，用总耗时除以总请求数算算术平均值，拿流量相差很大的两个分片验证。",
    task: "页面加载耗时为 [80,110,90,120] 毫秒，求平均耗时",
  },
  ja: {
    name: "算術平均",
    meaning: "観測値の合計を個数で割って平均を求めます。",
    prompt: "ログの分割で週平均が変わります。{target} の集計で総時間を総件数で割って算術平均を求め、件数が偏った 2 分割で検証してください。",
    task: "ページ読み込み時間 [80,110,90,120] ms の平均を求めて",
  },
  es: {
    name: "Media aritmética",
    meaning: "Suma los datos y divide el resultado por su cantidad.",
    prompt: "La media semanal cambia al repartir los registros. En {target}, calcula la media aritmética con el tiempo total y el número de peticiones y prueba dos grupos con tráfico desigual.",
    task: "Calcula el tiempo medio de carga de página en ms para [80,110,90,120]",
  },
  ko: {
    name: "산술 평균",
    meaning: "관측값을 전부 더한 뒤 개수로 나눠 평균을 구합니다.",
    prompt: "로그를 나누는 방식에 따라 주간 평균이 달라져요. {target} 집계에서 총 시간을 전체 요청 수로 나눠 산술평균을 구하고 트래픽이 다른 두 그룹으로 검증해 주세요.",
    task: "페이지 로드 시간 [80,110,90,120] ms의 평균을 구해 줘",
  },
  fr: {
    name: "Moyenne arithmétique",
    meaning: "On divise la somme des observations par leur nombre.",
    prompt: "La moyenne change avec le découpage des journaux. En {target}, calcule la moyenne arithmétique sur la durée totale et le nombre de requêtes, puis teste deux lots de tailles différentes.",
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
