import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 8,
  order: 38,
  en: {
    name: "Optimistic UI",
    meaning: "Show the expected result immediately and reconcile the display when the server responds.",
    prompt: "The {target} like button feels slow. Start at {input} likes, update immediately, block duplicate submissions and restore the previous count with a retry option if saving fails.",
    task: "Start with {input} likes. Display one more immediately, simulate a failed save and roll back. Return the displayed counts before, during and after",
  },
  zh: {
    name: "乐观更新",
    meaning: "先显示预期操作结果，收到服务器响应后再确认或修正界面。",
    prompt: "{target} 点赞按钮反馈太慢。以 {input} 个赞起步，点完先更新界面，提交中防止重复点击。保存失败就恢复原数值并提供重试。",
    task: "初始点赞数为 {input}，点击后立即加 1，模拟保存失败并回滚，返回点击前、保存中和失败后的显示数值",
  },
  ja: {
    name: "楽観的UI",
    meaning: "予想される結果をすぐに表示し、サーバーの応答に合わせて調整します。",
    prompt: "{target} のいいねを {input} 件から即時更新し、二重送信を防ぎ、失敗時は戻して再試行できるようにしてください。",
    task: "いいね {input} 件からすぐに 1 件増やし、保存失敗を模擬して元に戻す。操作前、保存中、失敗後の表示件数を返す",
  },
  es: {
    name: "Interfaz optimista",
    meaning: "Muestra el resultado previsto de inmediato y ajusta la pantalla cuando responde el servidor.",
    prompt: "En {target} actualiza al instante desde {input} me gusta, evita duplicados y revierte con opción de reintento si falla.",
    task: "Parte de {input} «me gusta», suma 1 de inmediato, simula un error al guardar y revierte. Devuelve los recuentos antes, durante y después",
  },
  ko: {
    name: "낙관적 UI",
    meaning: "예상 결과를 먼저 표시하고 서버 응답에 맞춰 화면을 조정합니다.",
    prompt: "{target} 좋아요 {input}개에서 즉시 반영하고 중복을 막아 실패 시 복구와 재시도를 제공해 주세요.",
    task: "좋아요 {input}개에서 즉시 1개 늘리고 저장 실패를 가정해 복구한 뒤 클릭 전, 저장 중, 실패 후의 표시 수를 반환해 줘",
  },
  fr: {
    name: "Interface optimiste",
    meaning: "Affiche le résultat attendu sans attendre puis ajuste l’affichage à la réponse du serveur.",
    prompt: "En {target} actualise immédiatement les {input} mentions, évite les doublons et rétablis le compteur avec possibilité de réessayer.",
    task: "Pars de {input} mentions « J’aime », ajoute 1 immédiatement puis simule un échec et annule. Renvoie les nombres affichés avant, pendant et après",
  },
  tags: "React useOptimistic TanStack Query JavaScript frontend UX rollback",
  related: ['lazy-loading', 'perceived-latency', 'server-side-rendering'],
  trial: {
    variable: "likes",
    initial: 10,
    alternatives: {"0":[0,1,0],"99":[99,100,99]},
  },
  effect: [
    "Likes jump from {0} to {1} immediately. A failed save restores {2}.",
    "点击后点赞数立即从 {0} 变成 {1}。保存失败，界面回滚到 {2}。",
    "いいねはすぐ {0} から {1} に増え、保存失敗で {2} に戻ります。",
    "Los me gusta pasan de {0} a {1}. Si falla el guardado, vuelven a {2}.",
    "좋아요가 {0}에서 {1}로 바뀌고 저장 실패 시 {2}로 돌아갑니다.",
    "Les mentions passent de {0} à {1}. Un échec ramène le total à {2}.",
  ],
  demo: (saved = 10) => {
    const pending = saved + 1
    const accepted = false
    return [saved, pending, accepted ? pending : saved]
  },
  expected: [10, 11, 10],
} satisfies WordDefinition
