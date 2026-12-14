import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 7,
  order: 7,
  en: {
    name: "Throttle",
    meaning: "Run the first event immediately and ignore new events for a fixed interval.",
    prompt: "The {target} scroll handler redraws too often. Run the first event immediately, then allow at most one update every {input} ms. Log accepted timestamps.",
    task: "Throttle scroll events at [0,40,110,160,230] ms to one call per {input} ms and return call times",
  },
  zh: {
    name: "节流",
    meaning: "首次事件立即执行，在固定间隔内忽略后续事件。",
    prompt: "{target} 列表滚动时重绘太频繁。第一次滚动立即更新，之后每 {input} 毫秒最多更新一次，记录真正执行的时间戳。",
    task: "对 [0,40,110,160,230] 毫秒的滚动事件做节流，每 {input} 毫秒最多执行一次，返回执行时刻",
  },
  ja: {
    name: "スロットリング",
    meaning: "最初のイベントをすぐに処理し、一定時間は後続のイベントを無視します。",
    prompt: "{target} のスクロール初回を即時処理し、以後 {input} ms に 1 回までにして時刻を記録してください。",
    task: "[0,40,110,160,230] ms のスクロール通知を {input} ms に 1 回までに制限し、実行時刻を返す",
  },
  es: {
    name: "Limitación de frecuencia",
    meaning: "Procesa el primer evento de inmediato e ignora los siguientes durante un intervalo fijo.",
    prompt: "En {target} procesa el primer desplazamiento al instante y limita los siguientes a uno cada {input} ms. Registra las horas.",
    task: "Limita los eventos de desplazamiento en [0,40,110,160,230] ms a una llamada por cada {input} ms y devuelve sus instantes",
  },
  ko: {
    name: "스로틀링",
    meaning: "첫 이벤트를 바로 처리하고 일정 시간 동안 후속 이벤트를 무시합니다.",
    prompt: "{target} 스크롤은 처음 즉시 실행하고 이후 {input}ms마다 최대 한 번 갱신해 시각을 기록해 주세요.",
    task: "[0,40,110,160,230]ms에 발생한 스크롤 이벤트를 {input}ms당 한 번으로 제한하고 실행 시각을 반환해 줘",
  },
  fr: {
    name: "Limitation de fréquence",
    meaning: "Traite le premier événement immédiatement puis ignore les suivants pendant un délai fixe.",
    prompt: "En {target} traite le premier défilement immédiatement puis limite à une mise à jour toutes les {input} ms. Note les instants.",
    task: "Limite les défilements à [0,40,110,160,230] ms à un appel toutes les {input} ms et renvoie les instants des appels",
  },
  tags: "JavaScript TypeScript React scroll performance frontend",
  related: ['debounce', 'button-debouncing'],
  trial: {
    variable: "interval (ms)",
    initial: 100,
    alternatives: {"40":[0,40,110,160,230],"200":[0,230]},
  },
  effect: [
    "5 scroll events → {count} updates. Each accepted event starts a new {input} ms interval.",
    "5 次滚动触发了 {count} 次更新。每次执行后，接下来的 {input} ms 内不重复执行。",
    "スクロール 5 回で更新は {count} 回。更新間隔は最低 {input} ms。",
    "5 eventos → {count} actualizaciones, separadas por al menos {input} ms.",
    "스크롤 5회에 {count}회 갱신합니다. 최소 간격은 {input} ms입니다.",
    "5 défilements → {count} mises à jour, espacées d’au moins {input} ms.",
  ],
  demo: (interval = 100) => {
    let nextAllowed = 0
    return [0, 40, 110, 160, 230].filter(time => {
      if (time < nextAllowed) return false
      nextAllowed = time + interval
      return true
    })
  },
  expected: [0, 110, 230],
} satisfies WordDefinition
