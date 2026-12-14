import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Continuous Batching",
    meaning: "Refresh active requests between iterations so new requests can fill freed slots.",
    prompt: "The {target} server waits for the longest response before admitting another request. Refill slots after each iteration and test with one long chat and many short ones.",
    task: "capacity = 2 · A(1), B(3) · queue = [C] → next batch",
  },
  zh: {
    name: "连续批处理",
    meaning: "每轮更新请求批次，完成的请求腾出位置后，新请求就能加入。",
    prompt: "{target} 服务要等最长的回复结束才接下一批请求。改成每轮结束就补空位，用一条长对话混多条短对话检查排队时间。",
    task: "capacity = 2 · A(1), B(3) · queue = [C] → next batch",
  },
  ja: {
    name: "連続バッチ処理",
    meaning: "反復ごとに処理中の要求を入れ替えて空きを埋めます。",
    prompt: "{target} で長い回答を待たず反復ごとに空きを埋め、長文 1 件と多数の短文で待ち時間を確認してください。",
    task: "capacity = 2 · A(1), B(3) · queue = [C] → next batch",
  },
  es: {
    name: "Procesamiento continuo por lotes",
    meaning: "Renueva las peticiones activas en cada iteración para llenar huecos.",
    prompt: "El servidor en {target} espera a la respuesta más larga. Rellena huecos por iteración y prueba una conversación larga con muchas cortas.",
    task: "capacity = 2 · A(1), B(3) · queue = [C] → next batch",
  },
  ko: {
    name: "연속 배칭",
    meaning: "반복마다 완료된 요청 자리에 새 요청을 넣어요.",
    prompt: "{target} 서버가 가장 긴 답을 기다려요. 매 회차 빈자리를 채우고 긴 대화 하나와 짧은 여러 건으로 확인해 주세요.",
    task: "capacity = 2 · A(1), B(3) · queue = [C] → next batch",
  },
  fr: {
    name: "Traitement continu par lots",
    meaning: "Actualise le lot à chaque tour pour combler les places libres.",
    prompt: "Le serveur en {target} attend la réponse la plus longue. Remplis les places à chaque tour et teste un dialogue long avec de nombreux courts.",
    task: "capacity = 2 · A(1), B(3) · queue = [C] → next batch",
  },
  tags: "llm python 推理引擎 大模型 dynamic batching inflight iteration serving 批处理",
  related: ['request-scheduler', 'token-budget', 'preemption'],
  demo: () => {
    const running = [{ id: 'A', left: 1 }, { id: 'B', left: 3 }]
    const next = running.filter(item => item.left > 1).map(item => item.id)
    return [...next, 'C'].slice(0, 2)
  },
  expected: ['B', 'C'],
} satisfies WordDefinition
