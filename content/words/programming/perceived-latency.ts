import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 8,
  order: 37,
  en: {
    name: "Perceived Latency",
    meaning: "How long an action feels like it takes. Early visual feedback can make the wait feel shorter.",
    prompt: "The {target} results page looks frozen during slow requests. Show a placeholder after {input} ms only if data is still pending. Measure first feedback separately from completion time.",
    task: "Use time to first feedback as a proxy for perceived wait. A request takes 900 ms. Compare showing only the result with showing a placeholder at {input} ms",
  },
  zh: {
    name: "感知延迟",
    meaning: "用户感觉操作耗费的时间。尽早给出可见反馈，可以缩短主观等待感。",
    prompt: "{target} 结果页在慢网下像卡死了。等 {input} 毫秒还没数据才显示占位，快请求别闪一下。分别记录首次反馈和真正完成的时间。",
    task: "用首次反馈时间近似感知等待。请求耗时 900 毫秒，对比只显示结果和在 {input} 毫秒时显示占位图的首次反馈时间",
  },
  ja: {
    name: "体感遅延",
    meaning: "利用者が感じる待ち時間です。早めの視覚的な反応で待ち時間を短く感じられます。",
    prompt: "{target} で {input} ms 後も処理中なら仮表示し、初回反応と完了を別々に測ってください。",
    task: "初回の表示までの時間で待ち時間を近似する。900 ms の処理で結果のみを表示する場合と {input} ms で仮表示を出す場合を比較する",
  },
  es: {
    name: "Latencia percibida",
    meaning: "Es la espera que siente el usuario. Una señal visual temprana puede acortarla.",
    prompt: "En {target} muestra un marcador tras {input} ms solo si sigue pendiente y mide primera respuesta y final por separado.",
    task: "Usa el tiempo hasta la primera señal para estimar la espera. Compara mostrar solo el resultado a los 900 ms con mostrar un marcador a los {input} ms",
  },
  ko: {
    name: "체감 지연 시간",
    meaning: "사용자가 체감하는 대기 시간입니다. 시각적 피드백이 빠르면 더 짧게 느낄 수 있습니다.",
    prompt: "{target}에서 {input}ms 뒤에도 대기 중이면 자리 표시자를 띄우고 첫 피드백과 완료 시간을 나눠 주세요.",
    task: "첫 피드백 시간을 체감 대기 시간의 근삿값으로 삼아 900ms에 결과만 표시할 때와 {input}ms에 자리 표시자를 먼저 보여 줄 때를 비교해 줘",
  },
  fr: {
    name: "Latence perçue",
    meaning: "C’est la durée ressentie par l’utilisateur. Un premier retour visuel rapide peut la réduire.",
    prompt: "En {target} affiche un squelette après {input} ms seulement si nécessaire et mesure séparément premier retour et fin.",
    task: "Estime l’attente par le délai du premier retour. Compare le résultat seul à 900 ms avec un aperçu provisoire à {input} ms",
  },
  tags: "UX React JavaScript skeleton loading frontend performance feedback",
  related: ['lazy-loading', 'optimistic-ui', 'server-side-rendering', 'progressive-disclosure', 'information-scent'],
  trial: {
    variable: "placeholder (ms)",
    initial: 80,
    alternatives: {"300":[900,300],"900":[900,900]},
  },
  effect: [
    "First feedback: {1} ms with a placeholder vs {0} ms without. Completion still takes {0} ms.",
    "有占位图时第 {1} ms 就能看到反馈，没有则要等到第 {0} ms。请求本身仍耗时 {0} ms。",
    "仮表示ありで {1} ms、なしで {0} ms。完了はどちらも {0} ms。",
    "Primera señal: {1} ms con marcador y {0} ms sin él. El total sigue en {0} ms.",
    "첫 표시: 자리 표시자 사용 시 {1} ms, 미사용 시 {0} ms. 완료 시간은 {0} ms입니다.",
    "Premier retour en {1} ms avec aperçu, {0} ms sans. Durée totale inchangée : {0} ms.",
  ],
  demo: (placeholder = 80) => {
    const completed = 900
    return [completed, Math.min(placeholder, completed)]
  },
  expected: [900, 80],
} satisfies WordDefinition
