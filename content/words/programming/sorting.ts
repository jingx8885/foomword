import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 3,
  order: 16,
  en: {
    name: "Sorting",
    meaning: "A comparison rule puts items into a useful order, such as lowest price first.",
    task: "Sort [12,3,20,1] from lowest to highest using numeric comparison",
  },
  zh: {
    name: "排序",
    meaning: "按照比较规则排列元素，例如将价格从低到高排列。",
    task: "用数值比较将 [12,3,20,1] 从小到大排列",
  },
  ja: {
    name: "ソート",
    meaning: "価格の安い順など、比較規則に沿って項目を並べます。",
    task: "[12,3,20,1] を数値として比較し、小さい順に並べる",
  },
  es: {
    name: "Ordenación",
    meaning: "Una regla de comparación organiza los elementos, por ejemplo del precio más bajo al más alto.",
    task: "Ordena [12,3,20,1] de menor a mayor mediante una comparación numérica",
  },
  ko: {
    name: "정렬",
    meaning: "낮은 가격순처럼 비교 규칙에 맞춰 항목을 정렬합니다.",
    task: "[12,3,20,1]을 숫자로 비교해 오름차순으로 정렬해 줘",
  },
  fr: {
    name: "Tri",
    meaning: "Une règle de comparaison ordonne les éléments, par exemple par prix croissant.",
    task: "Trie [12,3,20,1] par ordre croissant avec une comparaison numérique",
  },
  tags: "Python JavaScript C++ Java algorithm comparator numeric array",
  related: ['binary-search', 'database-index'],
  demo: () => [12, 3, 20, 1].sort((left, right) => left - right),
  expected: [1, 3, 12, 20],
} satisfies WordDefinition
