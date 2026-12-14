import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 1,
  order: 34,
  en: {
    name: "State Management",
    meaning: "Keep track of application data and define how actions update it.",
    task: "From an empty cart, reduce actions [\"add\",\"add\",\"remove\"] into a final item count, changing by one per action",
  },
  zh: {
    name: "状态管理",
    meaning: "集中跟踪应用数据，并明确不同操作如何更新它。",
    task: "从空购物车开始，用归约函数依次处理 [\"add\",\"add\",\"remove\"]，每次增减 1 件，返回最终数量",
  },
  ja: {
    name: "状態管理",
    meaning: "アプリのデータを追跡し、操作による更新方法を決めます。",
    task: "空のカートから [\"add\",\"add\",\"remove\"] を reduce で処理し、毎回 1 個ずつ増減して最終個数を返す",
  },
  es: {
    name: "Gestión de estado",
    meaning: "Mantiene los datos de la aplicación y define cómo cambia cada dato ante una acción.",
    task: "Desde un carrito vacío, usa reduce con [\"add\",\"add\",\"remove\"] sumando o restando 1 por acción y devuelve la cantidad final",
  },
  ko: {
    name: "상태 관리",
    meaning: "앱 데이터를 추적하고 동작에 따라 데이터를 갱신하는 방법을 정의합니다.",
    task: "빈 장바구니에서 [\"add\",\"add\",\"remove\"]를 reduce로 처리해 한 번에 1개씩 더하거나 빼고 최종 수량을 반환해 줘",
  },
  fr: {
    name: "Gestion d’état",
    meaning: "Suit les données de l’application et définit les changements produits par chaque action.",
    task: "Pars d’un panier vide et applique reduce à [\"add\",\"add\",\"remove\"] en ajoutant ou retirant 1 article par action. Renvoie la quantité finale",
  },
  tags: "React Redux Zustand Vue Pinia Swift SwiftUI Dart Flutter Kotlin Compose JavaScript TypeScript frontend reducer",
  related: ['observer-pattern', 'immutability', 'virtual-dom', 'inventory-system', 'entity-component-system'],
  demo: () => ['add', 'add', 'remove'].reduce((count, action) => action === 'add' ? count + 1 : count - 1, 0),
  expected: 1,
} satisfies WordDefinition
