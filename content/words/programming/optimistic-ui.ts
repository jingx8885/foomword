import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 8,
  order: 38,
  en: {
    name: "Optimistic UI",
    meaning: "Show the expected result immediately and reconcile the display when the server responds.",
    task: "Start with 10 likes. Display one more immediately, simulate a failed save and roll back. Return the displayed counts before, during and after",
  },
  zh: {
    name: "乐观更新",
    meaning: "先显示预期操作结果，收到服务器响应后再确认或修正界面。",
    task: "初始点赞数为 10，点击后立即加 1，模拟保存失败并回滚，返回点击前、保存中和失败后的显示数值",
  },
  ja: {
    name: "楽観的UI",
    meaning: "予想される結果をすぐに表示し、サーバーの応答に合わせて調整します。",
    task: "いいね 10 件からすぐに 1 件増やし、保存失敗を模擬して元に戻す。操作前、保存中、失敗後の表示件数を返す",
  },
  es: {
    name: "Interfaz optimista",
    meaning: "Muestra el resultado previsto de inmediato y ajusta la pantalla cuando responde el servidor.",
    task: "Parte de 10 «me gusta», suma 1 de inmediato, simula un error al guardar y revierte. Devuelve los recuentos antes, durante y después",
  },
  ko: {
    name: "낙관적 UI",
    meaning: "예상 결과를 먼저 표시하고 서버 응답에 맞춰 화면을 조정합니다.",
    task: "좋아요 10개에서 즉시 1개 늘리고 저장 실패를 가정해 복구한 뒤 클릭 전, 저장 중, 실패 후의 표시 수를 반환해 줘",
  },
  fr: {
    name: "Interface optimiste",
    meaning: "Affiche le résultat attendu sans attendre puis ajuste l’affichage à la réponse du serveur.",
    task: "Pars de 10 mentions « J’aime », ajoute 1 immédiatement puis simule un échec et annule. Renvoie les nombres affichés avant, pendant et après",
  },
  tags: "React useOptimistic TanStack Query JavaScript frontend UX rollback",
  related: ['lazy-loading', 'perceived-latency', 'server-side-rendering'],
  trial: {
    variable: "likes",
    initial: 10,
    alternatives: {"0":[0,1,0],"99":[99,100,99]},
  },
  demo: (saved = 10) => {
    const pending = saved + 1
    const accepted = false
    return [saved, pending, accepted ? pending : saved]
  },
  expected: [10, 11, 10],
} satisfies WordDefinition
