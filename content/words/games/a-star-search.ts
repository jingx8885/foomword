import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 5,
  order: 43,
  en: {
    name: "A* Search",
    meaning: "Prioritize paths by the cost so far plus an estimate of the remaining cost to the goal.",
    prompt: "Use A* for the {target} weighted tile map. Return the route and cost and compare against Dijkstra on a map where fewer steps cost more.",
    task: "Use A* to return the cheapest path from A to D as a string. Directed costs AB=1, AC=3, BD=6, CD=1. Heuristics for A,B,C,D are [3,4,1,0]",
  },
  zh: {
    name: "A* 搜索",
    meaning: "把已走路径的成本和到终点的估算成本相加，优先扩展总和较小的路径。",
    prompt: "{target} 地图里不同地块代价不同。用 A* 返回路线和总代价，再拿一张步数少反而更贵的地图对照 Dijkstra。",
    task: "有向边成本 AB=1、AC=3、BD=6、CD=1，A、B、C、D 的启发值是 [3,4,1,0]。用 A* 返回从 A 到 D 的最低成本路径字符串",
  },
  ja: {
    name: "A* 探索",
    meaning: "実コストとゴールまでの推定コストの和が小さい経路を優先します。",
    prompt: "{target} の重み付き地図で A* の経路と費用をダイクストラと比べてください。",
    task: "有向辺 AB=1, AC=3, BD=6, CD=1、A,B,C,D の推定値 [3,4,1,0] で A* により A から D への最小コスト経路を文字列で返して",
  },
  es: {
    name: "Búsqueda A*",
    meaning: "Prioriza rutas por la suma del coste acumulado y el estimado hasta la meta.",
    prompt: "Compara A* en {target} con Dijkstra en un mapa donde menos pasos cuestan más.",
    task: "Con arcos AB=1, AC=3, BD=6, CD=1 y heurísticas [3,4,1,0] para A,B,C,D, usa A* y devuelve la ruta más barata de A a D como cadena",
  },
  ko: {
    name: "A* 탐색",
    meaning: "누적 비용과 목적지까지의 추정 비용을 더해 값이 작은 경로를 우선합니다.",
    prompt: "{target} 가중 지도에서 짧은 길이 더 비싼 예로 A*와 다익스트라 비용을 비교해 주세요.",
    task: "방향 간선 AB=1, AC=3, BD=6, CD=1과 A,B,C,D의 추정치 [3,4,1,0]으로 A*를 실행해 A에서 D까지 최소 비용 경로를 문자열로 반환해 줘",
  },
  fr: {
    name: "Recherche A*",
    meaning: "Les chemins sont classés par coût cumulé plus coût estimé jusqu’au but.",
    prompt: "En {target} compare A* à Dijkstra quand le chemin le plus court en pas coûte davantage.",
    task: "Avec les arcs AB=1, AC=3, BD=6, CD=1 et les estimations [3,4,1,0] pour A,B,C,D, renvoie avec A* le trajet le moins coûteux de A à D sous forme de chaîne",
  },
  tags: "AStar A* pathfinding Godot Unity C++ C# heuristic AI",
  related: ['queue', 'breadth-first-search', 'pathfinding'],
  demo: () => {
    const costs = { AB: 1, AC: 3, BD: 6, CD: 1 }
    const estimates = new Map([['A', 3], ['B', 4], ['C', 1], ['D', 0]])
    const best = new Map([['A', 0]])
    const queue = [{ path: 'A', cost: 0, score: 3 }]
    while (queue.length) {
      queue.sort((left, right) => left.score - right.score)
      const current = queue.shift()
      if (!current) break
      const node = current.path.slice(-1)
      if (current.cost !== best.get(node)) continue
      if (node === 'D') return current.path
      for (const [edge, weight] of Object.entries(costs)) {
        if (node !== edge[0]) continue
        const cost = current.cost + weight
        if (cost >= (best.get(edge[1]) ?? Infinity)) continue
        best.set(edge[1], cost)
        const score = cost + (estimates.get(edge[1]) ?? 0)
        queue.push({ path: current.path + edge[1], cost, score })
      }
    }
    return null
  },
  expected: 'ACD',
} satisfies WordDefinition
