import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "P99 Latency",
    meaning: "The 99th percentile of measured request durations.",
    prompt: "Median latency is fine but users report stalls. Add nearest-rank P99 to the {target} request report by input-length bucket and include the sample count.",
    task: "98 × 20 ms, 120 ms, 940 ms · P99 nearest rank",
  },
  zh: {
    name: "P99 延迟",
    meaning: "一批请求耗时的第 99 百分位数，用来观察长尾请求。",
    prompt: "中位延迟正常，用户却经常反馈卡顿。给 {target} 报表按输入长度分组，用最近秩法算 P99，同时显示各组样本量。",
    task: "98 × 20 ms, 120 ms, 940 ms · P99 nearest rank",
  },
  ja: {
    name: "P99 レイテンシ",
    meaning: "要求時間の 99 パーセンタイルです。",
    prompt: "中央値は良いのに待たされます。{target} で入力長別に最近順位法の P99 と件数を出してください。",
    task: "98 × 20 ms, 120 ms, 940 ms · P99 nearest rank",
  },
  es: {
    name: "Latencia P99",
    meaning: "Percentil 99 de la duración de las peticiones.",
    prompt: "Hay pausas pese a una mediana normal. Añade P99 por rango más cercano y número de muestras por longitud en {target}.",
    task: "98 × 20 ms, 120 ms, 940 ms · P99 nearest rank",
  },
  ko: {
    name: "P99 지연 시간",
    meaning: "요청 처리 시간의 99번째 백분위수예요.",
    prompt: "중앙값은 정상인데 멈춤이 있어요. {target} 보고서에서 입력 길이별로 최근접 순위 P99와 건수를 표시해 주세요.",
    task: "98 × 20 ms, 120 ms, 940 ms · P99 nearest rank",
  },
  fr: {
    name: "Latence P99",
    meaning: "99e centile des durées de requêtes.",
    prompt: "La médiane est bonne mais le service se fige. Affiche en {target} le P99 par rang le plus proche et l’effectif par longueur.",
    task: "98 × 20 ms, 120 ms, 940 ms · P99 nearest rank",
  },
  tags: "llm python 推理引擎 大模型 percentile tail latency p50 p95 尾延迟",
  related: ['ttft', 'tpot', 'tokens-per-second'],
  demo: () => {
    const times = [...Array(98).fill(20), 120, 940].sort((left, right) => left - right)
    return times[Math.ceil(0.99 * times.length) - 1]
  },
  expected: 120,
} satisfies WordDefinition
