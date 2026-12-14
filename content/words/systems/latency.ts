import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Latency",
    meaning: "Elapsed time from submitting one operation to receiving its result.",
    prompt: "Track per-read latency in {target} from submission to completion. Match responses by request ID so out-of-order completions do not skew results.",
    task: "(submit, complete) = [(0,5),(2,12),(5,8)] ms",
  },
  zh: {
    name: "延迟",
    meaning: "一次操作从提交到结果返回所用的时间。",
    prompt: "用 {target} 统计每次读请求从提交到完成的延迟。回调可能乱序，按请求 ID 配对时间戳，别按返回顺序算。",
    task: "(submit, complete) = [(0,5),(2,12),(5,8)] ms",
  },
  ja: {
    name: "レイテンシ",
    meaning: "要求を出して結果を受け取るまでの時間です。",
    prompt: "{target} で完了順に依存せず要求 ID で送信と完了を対応させてください。",
    task: "(submit, complete) = [(0,5),(2,12),(5,8)] ms",
  },
  es: {
    name: "Latencia",
    meaning: "Tiempo desde el envío hasta el resultado.",
    prompt: "Mide en {target} la latencia de lectura por ID para admitir respuestas desordenadas.",
    task: "(submit, complete) = [(0,5),(2,12),(5,8)] ms",
  },
  ko: {
    name: "지연 시간",
    meaning: "요청을 제출하고 결과를 받기까지의 시간이에요.",
    prompt: "{target}에서 읽기 완료 순서가 바뀌어도 ID로 시각을 연결해 지연을 구해 주세요.",
    task: "(submit, complete) = [(0,5),(2,12),(5,8)] ms",
  },
  fr: {
    name: "Latence",
    meaning: "Durée entre la demande et son résultat.",
    prompt: "Mesure en {target} la latence de lecture par ID même si les réponses sont désordonnées.",
    task: "(submit, complete) = [(0,5),(2,12),(5,8)] ms",
  },
  tags: "response time io 延迟",
  related: ['benchmark', 'throughput', 'profiling'],
  demo: () => {
    const requests = [[0,5],[2,12],[5,8]]
    return requests.map(([start,end]) => end-start)
  },
  expected: [5,10,3],
} satisfies WordDefinition
