import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 6,
  order: 33,
  en: {
    name: "Induction Variable",
    meaning: "A loop variable changes by a predictable amount each iteration, often serving as an index.",
    task: "Infer [start,step] from loop index observations [3,7,11,15] assuming a constant step",
  },
  zh: {
    name: "归纳变量",
    meaning: "循环中每轮按规律变化的变量，常用作索引。",
    task: "循环索引依次为 [3,7,11,15]，假设步长固定，推断 [初值,步长]",
  },
  ja: {
    name: "帰納変数",
    meaning: "ループの反復ごとに規則的に変化する変数で、添字によく使います。",
    task: "ループの添字 [3,7,11,15] の増分が一定と仮定して [初期値,増分] を求めて",
  },
  es: {
    name: "Variable de inducción",
    meaning: "Una variable cambia de forma predecible en cada iteración y suele servir de índice.",
    task: "Deduce [inicio,paso] de los índices [3,7,11,15] con paso constante",
  },
  ko: {
    name: "귀납 변수",
    meaning: "루프를 반복할 때마다 규칙적으로 변하는 변수로, 인덱스로 자주 씁니다.",
    task: "루프 인덱스 [3,7,11,15]의 증가량이 일정하다고 보고 [초깃값,증가량]을 구해 줘",
  },
  fr: {
    name: "Variable d’induction",
    meaning: "Cette variable évolue de façon prévisible à chaque itération et sert souvent d’indice.",
    task: "Déduis [départ,pas] des indices [3,7,11,15] en supposant le pas constant",
  },
  tags: "loop for compiler analysis LLVM C",
  related: ['loop-invariant', 'strength-reduction'],
  demo: () => {
    const indices = [3, 7, 11, 15]
    return [indices[0], indices[1] - indices[0]]
  },
  expected: [3, 4],
} satisfies WordDefinition
