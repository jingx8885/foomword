import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 7,
  order: 7,
  en: {
    name: "Throttle",
    meaning: "Run the first event immediately and ignore new events for a fixed interval.",
    task: "Throttle scroll events at [0,40,110,160,230] ms to one call per 100 ms and return call times",
  },
  zh: {
    name: "节流",
    meaning: "首次事件立即执行，在固定间隔内忽略后续事件。",
    task: "对 [0,40,110,160,230] 毫秒的滚动事件做节流，每 100 毫秒最多执行一次，返回执行时刻",
  },
  ja: {
    name: "スロットリング",
    meaning: "最初のイベントをすぐに処理し、一定時間は後続のイベントを無視します。",
    task: "[0,40,110,160,230] ms のスクロール通知を 100 ms に 1 回までに制限し、実行時刻を返す",
  },
  es: {
    name: "Limitación de frecuencia",
    meaning: "Procesa el primer evento de inmediato e ignora los siguientes durante un intervalo fijo.",
    task: "Limita los eventos de desplazamiento en [0,40,110,160,230] ms a una llamada por cada 100 ms y devuelve sus instantes",
  },
  ko: {
    name: "스로틀링",
    meaning: "첫 이벤트를 바로 처리하고 일정 시간 동안 후속 이벤트를 무시합니다.",
    task: "[0,40,110,160,230]ms에 발생한 스크롤 이벤트를 100ms당 한 번으로 제한하고 실행 시각을 반환해 줘",
  },
  fr: {
    name: "Limitation de fréquence",
    meaning: "Traite le premier événement immédiatement puis ignore les suivants pendant un délai fixe.",
    task: "Limite les défilements à [0,40,110,160,230] ms à un appel toutes les 100 ms et renvoie les instants des appels",
  },
  tags: "JavaScript TypeScript React scroll performance frontend",
  related: ['debounce', 'button-debouncing'],
  trial: {
    variable: "interval (ms)",
    initial: 100,
    alternatives: {"40":[0,40,110,160,230],"200":[0,230]},
  },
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
