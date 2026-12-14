import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 5,
  order: 13,
  en: {
    name: "Dominator",
    meaning: "A node dominates a target when every path from the entry to the target visits it.",
    prompt: "Highlight the required steps in the {target} lesson graph. For a chosen destination show nodes on every path from entry, not just the shortest one.",
    task: "Given all paths ABD and ACD, list the dominators of D in path order, including D",
  },
  zh: {
    name: "支配节点",
    meaning: "若从入口到目标的每条路径都经过同一节点，该节点就支配目标。",
    prompt: "{target} 教学图里点选终点时，高亮从入口到它所有路径都必须经过的节点，别只看最短路。",
    task: "已知所有路径为 ABD 和 ACD，按路径顺序列出 D 的支配节点，包含 D 本身",
  },
  ja: {
    name: "支配節点",
    meaning: "入口から対象までの全経路があるノードを通るとき、そのノードは対象を支配します。",
    prompt: "{target} の教材で目的地までの全経路に共通の点を強調してください。",
    task: "全経路が ABD と ACD のとき、D 自身を含む D の支配節点を経路順に並べて",
  },
  es: {
    name: "Dominador",
    meaning: "Un nodo domina a otro si todos los caminos desde la entrada al segundo pasan por el primero.",
    prompt: "En {target} destaca los nodos de todas las rutas desde la entrada al destino.",
    task: "Si los únicos caminos son ABD y ACD, lista en orden los dominadores de D, incluido D",
  },
  ko: {
    name: "지배 노드",
    meaning: "입구에서 목표까지 모든 경로가 특정 노드를 지나면 그 노드가 목표를 지배합니다.",
    prompt: "{target} 교재에서 입구부터 목적지까지 모든 경로에 공통인 노드를 강조해 주세요.",
    task: "전체 경로가 ABD와 ACD일 때 D 자신을 포함한 지배 노드를 경로 순으로 나열해 줘",
  },
  fr: {
    name: "Dominateur",
    meaning: "Un nœud domine une cible si tous les chemins de l’entrée à la cible passent par lui.",
    prompt: "En {target} souligne les nœuds communs à tous les chemins vers la destination.",
    task: "Avec pour seuls chemins ABD et ACD, liste les dominateurs de D dans l’ordre du parcours, D inclus",
  },
  tags: "CFG LLVM graph compiler C++",
  related: ['back-edge', 'postdominator', 'control-dependence'],
  demo: () => {
    const paths = ['ABD', 'ACD']
    return [...paths[0]].filter(node => paths.every(path => path.includes(node)))
  },
  expected: ['A', 'D'],
} satisfies WordDefinition
