import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 6,
  order: 9,
  en: {
    name: "Immutability",
    meaning: "Create a new value when data changes so earlier versions remain available.",
    task: "Append 3 to [1,2] without modifying the original and return both arrays",
  },
  zh: {
    name: "不可变性",
    meaning: "修改数据时创建新值，保留原来的版本。",
    task: "向 [1,2] 追加 3，保持原数组不变并返回新旧数组",
  },
  ja: {
    name: "不変性",
    meaning: "データを変更するときは新しい値を作り、元の状態を残します。",
    task: "[1,2] を変更せずに 3 を追加し、新旧両方の配列を返す",
  },
  es: {
    name: "Inmutabilidad",
    meaning: "Cada cambio crea un valor nuevo y conserva la versión anterior.",
    task: "Añade 3 a [1,2] sin modificar el original y devuelve ambos arrays",
  },
  ko: {
    name: "불변성",
    meaning: "데이터를 변경할 때 새 값을 만들어 이전 버전을 유지합니다.",
    task: "[1,2] 원본을 유지한 채 3을 덧붙이고 두 배열을 모두 반환해 줘",
  },
  fr: {
    name: "Immuabilité",
    meaning: "Chaque modification crée une nouvelle valeur et préserve la version précédente.",
    task: "Ajoute 3 à [1,2] sans modifier l’original et renvoie les deux tableaux",
  },
  tags: "React Redux JavaScript TypeScript Rust functional state",
  related: ['closure', 'higher-order-function', 'pure-function', 'state-management', 'observer-pattern', 'virtual-dom'],
  demo: () => {
    const original = [1, 2]
    const updated = [...original, 3]
    return { original, updated }
  },
  expected: { original: [1, 2], updated: [1, 2, 3] },
} satisfies WordDefinition
