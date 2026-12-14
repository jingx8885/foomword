import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 2,
  order: 14,
  en: {
    name: "Permutation",
    meaning: "Count distinct ordered choices where swapping two items changes the result.",
    task: "Count the ways to fill three ranked slots from five distinct items without reuse",
  },
  zh: {
    name: "排列",
    meaning: "统计有序选取的方式，交换两个元素就得到不同排列。",
    task: "从 5 个不同物品中不重复地选出 3 个排出名次，求方案数",
  },
  ja: {
    name: "順列",
    meaning: "並べる順序を区別し、二つを入れ替えたら別の並びとして数えます。",
    task: "異なる 5 個の品物から重複なく 3 個を選び、順位を付ける方法が何通りあるか求めて",
  },
  es: {
    name: "Permutación",
    meaning: "Cuenta selecciones ordenadas donde intercambiar dos elementos cambia el resultado.",
    task: "Cuenta las formas de ocupar tres puestos ordenados con cinco objetos distintos sin repetirlos",
  },
  ko: {
    name: "순열",
    meaning: "선택한 항목의 순서를 구별해 순서가 바뀌면 다른 경우로 셉니다.",
    task: "서로 다른 물건 5개 중 중복 없이 3개를 뽑아 순위를 매기는 경우의 수를 구해 줘",
  },
  fr: {
    name: "Arrangement",
    meaning: "On compte les choix ordonnés, où échanger deux éléments change le résultat.",
    task: "Compte les façons d’attribuer trois places classées à cinq objets distincts sans répétition",
  },
  tags: "Python itertools combinatorics factorial ordered selection",
  related: ['combination', 'factorial'],
  demo: () => {
    let choices = 1
    for (let slot = 0; slot < 3; slot++) choices *= 5 - slot
    return choices
  },
  expected: 60,
} satisfies WordDefinition
