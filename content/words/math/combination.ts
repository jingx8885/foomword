import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 1,
  order: 15,
  en: {
    name: "Combination",
    meaning: "Count selections without distinguishing different orders of the same items.",
    prompt: "The team picker counts the same people in a different order twice. Replace the count with combinations in {target} and verify that choosing the whole roster yields one team.",
    task: "Count the different teams of three that can be chosen from six people",
  },
  zh: {
    name: "组合",
    meaning: "只看选中了哪些元素，同一批元素的不同顺序只算一种。",
    prompt: "组队页面把同一批人换个顺序又算了一次。用 {target} 把方案数改成按组合计算，选中全员时应该只有一种组队方式。",
    task: "从 6 人中选出 3 人组队，求不同队伍的数量",
  },
  ja: {
    name: "組合せ",
    meaning: "同じ要素を並べ替えても一つの選び方として数えます。",
    prompt: "同じメンバーが並び順で重複計上されます。{target} で組み合わせの数を求めるように直し、全員を選ぶと 1 チームになることを確認してください。",
    task: "6 人から 3 人を選ぶチームが何通りあるか計算して",
  },
  es: {
    name: "Combinación",
    meaning: "Cuenta grupos sin distinguir el orden de los mismos elementos.",
    prompt: "El selector duplica equipos al cambiar el orden. Calcula combinaciones en {target} y verifica que al elegir a toda la plantilla solo haya un equipo.",
    task: "Cuenta los equipos de tres que pueden formarse con seis personas",
  },
  ko: {
    name: "조합",
    meaning: "같은 항목을 다른 순서로 뽑아도 한 가지 경우로 셉니다.",
    prompt: "팀원 순서만 달라도 다른 팀으로 집계돼요. {target}에서 조합으로 계산하고 전원을 뽑으면 한 팀만 나오는지 확인해 주세요.",
    task: "6명 중 3명을 골라 만들 수 있는 팀의 수를 구해 줘",
  },
  fr: {
    name: "Combinaison",
    meaning: "On compte les groupes sans tenir compte de l’ordre des éléments.",
    prompt: "Changer l’ordre des membres double le décompte. Utilise les combinaisons en {target} et vérifie que sélectionner tout l’effectif donne une seule équipe.",
    task: "Compte les équipes de trois personnes qu’on peut former parmi six personnes",
  },
  tags: "Python itertools combinatorics binomial coefficient nCr",
  related: ['permutation', 'factorial'],
  demo: () => {
    let teams = 1
    for (let size = 1; size <= 3; size++) teams = teams * (6 - size + 1) / size
    return teams
  },
  expected: 20,
} satisfies WordDefinition
