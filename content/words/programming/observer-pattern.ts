import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 5,
  order: 29,
  en: {
    name: "Observer Pattern",
    meaning: "When something changes, automatically notify all subscribers.",
    task: "Notify two subscribers of a score of 5 and return their outputs, first double the score and then add 1 to the original",
  },
  zh: {
    name: "观察者模式",
    meaning: "当状态变化时，自动通知所有订阅者。",
    task: "将得分 5 通知两个订阅者，依次返回第一个的双倍得分和第二个的原得分加 1",
  },
  ja: {
    name: "オブザーバーパターン",
    meaning: "状態が変わると登録されたすべての購読者に自動で通知します。",
    task: "2 人の購読者に得点 5 を通知し、1 人目は得点の 2 倍、2 人目は元の得点に 1 を足した値を順に返す",
  },
  es: {
    name: "Patrón observador",
    meaning: "Notifica a todos los suscriptores de forma automática cuando hay un cambio.",
    task: "Notifica la puntuación 5 a dos suscriptores y devuelve sus resultados en orden. El primero la duplica y el segundo suma 1 al original",
  },
  ko: {
    name: "옵서버 패턴",
    meaning: "상태가 바뀌면 모든 구독자에게 자동으로 알립니다.",
    task: "두 구독자에게 점수 5를 알리고 첫째는 점수의 두 배, 둘째는 원래 점수에 1을 더한 값을 순서대로 반환해 줘",
  },
  fr: {
    name: "Patron observateur",
    meaning: "Prévient automatiquement tous les abonnés lors d’un changement.",
    task: "Notifie un score de 5 à deux abonnés et renvoie leurs résultats dans l’ordre. Le premier double le score et le second ajoute 1 au score initial",
  },
  tags: "JavaScript Java C# RxJS design pattern event listener subscription",
  related: ['state-management', 'immutability', 'virtual-dom'],
  demo: () => {
    const subscribers = [(score = 0) => score * 2, (score = 0) => score + 1]
    const notify = (score = 0) => subscribers.map(listener => listener(score))
    return notify(5)
  },
  expected: [10, 6],
} satisfies WordDefinition
