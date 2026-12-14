import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 3,
  order: 16,
  en: {
    name: "Sorting",
    meaning: "A comparison rule puts items into a useful order, such as lowest price first.",
    prompt: "The {target} price column puts 12 before 3. Sort numerically and retain the original order for equal prices.",
    task: "Sort [12,3,20,1] from lowest to highest using numeric comparison",
  },
  zh: {
    name: "排序",
    meaning: "按照比较规则排列元素，例如将价格从低到高排列。",
    prompt: "{target} 价格列里 12 排到了 3 前面。按数值排序，同价商品维持原来的相对顺序。",
    task: "用数值比较将 [12,3,20,1] 从小到大排列",
  },
  ja: {
    name: "ソート",
    meaning: "価格の安い順など、比較規則に沿って項目を並べます。",
    prompt: "{target} で価格を数値順にし、同額の並びを維持してください。",
    task: "[12,3,20,1] を数値として比較し、小さい順に並べる",
  },
  es: {
    name: "Ordenación",
    meaning: "Una regla de comparación organiza los elementos, por ejemplo del precio más bajo al más alto.",
    prompt: "Ordena precios numéricamente en {target} y conserva el orden de los empates.",
    task: "Ordena [12,3,20,1] de menor a mayor mediante una comparación numérica",
  },
  ko: {
    name: "정렬",
    meaning: "낮은 가격순처럼 비교 규칙에 맞춰 항목을 정렬합니다.",
    prompt: "{target}에서 가격을 숫자순으로 정렬하고 동가 순서는 유지해 주세요.",
    task: "[12,3,20,1]을 숫자로 비교해 오름차순으로 정렬해 줘",
  },
  fr: {
    name: "Tri",
    meaning: "Une règle de comparaison ordonne les éléments, par exemple par prix croissant.",
    prompt: "Trie les prix numériquement en {target} et garde l’ordre initial en cas d’égalité.",
    task: "Trie [12,3,20,1] par ordre croissant avec une comparaison numérique",
  },
  tags: "Python JavaScript C++ Java algorithm comparator numeric array",
  related: ['binary-search', 'database-index'],
  effect: [
    "Numeric order puts 3 before 12.",
    "按数值大小比较后，3 排在 12 前面。",
    "数値順で 3 が 12 より先です。",
    "3 va antes de 12.",
    "숫자순으로 3이 12보다 앞섭니다.",
    "Le tri numérique place 3 avant 12.",
  ],
  demo: () => [12, 3, 20, 1].sort((left, right) => left - right),
  expected: [1, 3, 12, 20],
} satisfies WordDefinition
