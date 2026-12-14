import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 8,
  order: 37,
  en: {
    name: "Perceived Latency",
    meaning: "How long an action feels like it takes. Early visual feedback can make the wait feel shorter.",
    task: "Use time to first feedback as a proxy for perceived wait. A request takes 900 ms. Compare showing only the result with showing a placeholder at 80 ms",
  },
  zh: {
    name: "感知延迟",
    meaning: "用户感觉操作耗费的时间。尽早给出可见反馈，可以缩短主观等待感。",
    task: "用首次反馈时间近似感知等待。请求耗时 900 毫秒，对比只显示结果和在 80 毫秒时显示占位图的首次反馈时间",
  },
  ja: {
    name: "体感遅延",
    meaning: "利用者が感じる待ち時間です。早めの視覚的な反応で待ち時間を短く感じられます。",
    task: "初回の表示までの時間で待ち時間を近似する。900 ms の処理で結果のみを表示する場合と 80 ms で仮表示を出す場合を比較する",
  },
  es: {
    name: "Latencia percibida",
    meaning: "Es la espera que siente el usuario. Una señal visual temprana puede acortarla.",
    task: "Usa el tiempo hasta la primera señal para estimar la espera. Compara mostrar solo el resultado a los 900 ms con mostrar un marcador a los 80 ms",
  },
  ko: {
    name: "체감 지연 시간",
    meaning: "사용자가 체감하는 대기 시간입니다. 시각적 피드백이 빠르면 더 짧게 느낄 수 있습니다.",
    task: "첫 피드백 시간을 체감 대기 시간의 근삿값으로 삼아 900ms에 결과만 표시할 때와 80ms에 자리 표시자를 먼저 보여 줄 때를 비교해 줘",
  },
  fr: {
    name: "Latence perçue",
    meaning: "C’est la durée ressentie par l’utilisateur. Un premier retour visuel rapide peut la réduire.",
    task: "Estime l’attente par le délai du premier retour. Compare le résultat seul à 900 ms avec un aperçu provisoire à 80 ms",
  },
  tags: "UX React JavaScript skeleton loading frontend performance feedback",
  related: ['lazy-loading', 'optimistic-ui', 'server-side-rendering', 'progressive-disclosure', 'information-scent'],
  trial: {
    variable: "placeholder (ms)",
    initial: 80,
    alternatives: {"300":[900,300],"900":[900,900]},
  },
  demo: (placeholder = 80) => {
    const completed = 900
    return [completed, Math.min(placeholder, completed)]
  },
  expected: [900, 80],
} satisfies WordDefinition
