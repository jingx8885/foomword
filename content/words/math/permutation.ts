import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 2,
  order: 14,
  en: {
    name: "Permutation",
    meaning: "Count distinct ordered choices where swapping two items changes the result.",
    prompt: "How many distinct podium orders could the leaderboard show? Count partial permutations in {target} without building the list, and reject requests for more places than competitors.",
    task: "Count the ways to fill three ranked slots from five distinct items without reuse",
  },
  zh: {
    name: "排列",
    meaning: "统计有序选取的方式，交换两个元素就得到不同排列。",
    prompt: "排行榜前三名有多少种可能的排列？给 {target} 后台加个计数函数，别枚举所有名单。名次多于参赛人数时要提示配置有误。",
    task: "从 5 个不同物品中不重复地选出 3 个排出名次，求方案数",
  },
  ja: {
    name: "順列",
    meaning: "並べる順序を区別し、二つを入れ替えたら別の並びとして数えます。",
    prompt: "表彰台の並びは何通りですか。{target} で順列を列挙せずに数え、入賞枠が参加人数を超えたら設定エラーにしてください。",
    task: "異なる 5 個の品物から重複なく 3 個を選び、順位を付ける方法が何通りあるか求めて",
  },
  es: {
    name: "Permutación",
    meaning: "Cuenta selecciones ordenadas donde intercambiar dos elementos cambia el resultado.",
    prompt: "¿Cuántos podios distintos podemos mostrar? Cuenta las permutaciones parciales en {target} sin enumerarlas y rechaza más puestos que participantes.",
    task: "Cuenta las formas de ocupar tres puestos ordenados con cinco objetos distintos sin repetirlos",
  },
  ko: {
    name: "순열",
    meaning: "선택한 항목의 순서를 구별해 순서가 바뀌면 다른 경우로 셉니다.",
    prompt: "시상대 순위가 몇 가지 나올 수 있나요? {target}로 순열을 나열하지 않고 개수를 구하고 시상 인원이 참가자보다 많으면 설정 오류를 알려 주세요.",
    task: "서로 다른 물건 5개 중 중복 없이 3개를 뽑아 순위를 매기는 경우의 수를 구해 줘",
  },
  fr: {
    name: "Arrangement",
    meaning: "On compte les choix ordonnés, où échanger deux éléments change le résultat.",
    prompt: "Combien de podiums différents peut-on afficher ? Compte les arrangements en {target} sans les énumérer et refuse un nombre de places supérieur au nombre de participants.",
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
