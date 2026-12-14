import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 7,
  order: 18,
  en: {
    name: "Breadth-First Search",
    meaning: "Visit nearby nodes first, then explore the next layer of neighbors.",
    prompt: "List related pages in {target} from nearest to farthest link distance. Traverse breadth first and avoid duplicates even when two pages link to the same destination.",
    task: "Traverse 0→[1,2], 1→[3], 2→[3] from 0 in breadth-first order, visiting each node once",
  },
  zh: {
    name: "广度优先搜索",
    meaning: "先访问最近的节点，再逐层访问更远的邻居。",
    prompt: "用 {target} 按链接跳数从近到远列出关联页面。广度优先遍历，两条路径指向同一页也只展示一次。",
    task: "从 0 开始广度优先遍历 0→[1,2]、1→[3]、2→[3]，每个节点只访问一次",
  },
  ja: {
    name: "幅優先探索",
    meaning: "近いノードから訪れ、隣接する次の層へと探索を広げます。",
    prompt: "{target} でリンクを幅優先にたどり、同じページは一度だけ表示してください。",
    task: "0 から 0→[1,2]、1→[3]、2→[3] を幅優先でたどり、各ノードを 1 回だけ訪れる",
  },
  es: {
    name: "Búsqueda en anchura",
    meaning: "Visita primero los nodos cercanos y después los de la siguiente capa.",
    prompt: "Recorre enlaces en anchura en {target} y muestra cada página una sola vez por cercanía.",
    task: "Recorre 0→[1,2], 1→[3], 2→[3] en anchura desde 0 y visita cada nodo una sola vez",
  },
  ko: {
    name: "너비 우선 탐색",
    meaning: "가까운 노드를 먼저 방문한 뒤 다음 층의 이웃을 탐색합니다.",
    prompt: "{target}에서 링크를 너비 우선 탐색해 가까운 순서대로 한 번씩 표시해 주세요.",
    task: "0부터 0→[1,2], 1→[3], 2→[3]을 너비 우선으로 탐색하며 각 노드를 한 번만 방문해 줘",
  },
  fr: {
    name: "Parcours en largeur",
    meaning: "Visite d’abord les nœuds les plus proches puis passe au niveau suivant.",
    prompt: "Parcours les liens en largeur en {target} et affiche chaque page une fois par distance.",
    task: "Parcours 0→[1,2], 1→[3], 2→[3] en largeur depuis 0 en ne visitant chaque nœud qu’une fois",
  },
  tags: "BFS graph algorithm Python JavaScript C++ Java queue",
  related: ['queue', 'pathfinding', 'a-star-search'],
  demo: () => {
    const edges = [[1, 2], [3], [3], []]
    const visited = new Set([0])
    const queue = [0]
    for (const node of queue) {
      for (const neighbor of edges[node]) {
        if (visited.has(neighbor)) continue
        visited.add(neighbor)
        queue.push(neighbor)
      }
    }
    return queue
  },
  expected: [0, 1, 2, 3],
} satisfies WordDefinition
