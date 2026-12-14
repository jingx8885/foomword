import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 6,
  order: 41,
  en: {
    name: "Postdominator",
    meaning: "A node postdominates a block if every path from that block to the exit goes through the node.",
    prompt: "Mark the first mandatory step after the {target} lesson’s decision. Check that all paths from the decision to the exit pass through it.",
    task: "All paths from A to exit E are ABDE and ACDE. List the postdominators of A other than A in path order",
  },
  zh: {
    name: "后支配节点",
    meaning: "如果从某个块到出口的每条路径都经过同一节点，该节点就后支配这个块。",
    prompt: "{target} 课堂流程里找出分支后第一个必经步骤，核对从分支到出口的每条路径都经过它。",
    task: "从 A 到出口 E 仅有 ABDE 和 ACDE 两条路径，按路径顺序列出 A 的后支配节点，不含 A",
  },
  ja: {
    name: "後支配節点",
    meaning: "ブロックから出口への全経路が通るノードはそのブロックを後支配します。",
    prompt: "{target} で分岐後に出口までの全経路が通る最初の点を示してください。",
    task: "A から出口 E への経路が ABDE と ACDE のみのとき、A 自身を除く A の後支配節点を経路順に並べて",
  },
  es: {
    name: "Postdominador",
    meaning: "Un nodo postdomina un bloque si todo camino del bloque a la salida pasa por ese nodo.",
    prompt: "En {target} marca el primer paso común a todos los caminos desde la decisión a la salida.",
    task: "Si de A a la salida E solo hay ABDE y ACDE, lista en orden de recorrido los postdominadores de A salvo A",
  },
  ko: {
    name: "후지배 노드",
    meaning: "블록에서 출구로 가는 모든 경로가 지나는 노드는 그 블록을 후지배합니다.",
    prompt: "{target}에서 분기 후 출구까지 모든 경로의 첫 공통 단계를 표시해 주세요.",
    task: "A에서 출구 E로 가는 경로가 ABDE와 ACDE뿐일 때 A 자신을 뺀 후지배 노드를 경로 순으로 나열해 줘",
  },
  fr: {
    name: "Postdominateur",
    meaning: "Un nœud postdomine un bloc si tout chemin du bloc à la sortie passe par ce nœud.",
    prompt: "En {target} repère la première étape commune à tous les chemins vers la sortie.",
    task: "Si les seuls chemins de A à la sortie E sont ABDE et ACDE, donne dans l’ordre les postdominateurs de A sauf A",
  },
  tags: "CFG control flow graph merge compiler LLVM",
  related: ['dominator', 'back-edge', 'control-dependence'],
  demo: () => {
    const paths = ['ABDE', 'ACDE']
    return [...paths[0].slice(1)].filter(node => paths.every(path => path.includes(node)))
  },
  expected: ['D', 'E'],
} satisfies WordDefinition
