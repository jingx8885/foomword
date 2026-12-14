import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 1,
  order: 6,
  en: {
    name: "Pathfinding",
    meaning: "Search the available routes so a character can reach a goal around obstacles.",
    prompt: "The {target} delivery character takes unnecessary detours. Find a shortest route on the unweighted map and return a clear no-route state for isolated rooms.",
    task: "Use BFS to find the shortest path from A to D along directed edges AB, AC, BE, CD",
  },
  zh: {
    name: "寻路",
    meaning: "在可通行的路线中搜索，让角色绕开障碍到达目标。",
    prompt: "{target} 送货角色老绕远。地图每条边代价相同，找一条步数最少的路线，房间不连通时明确提示无路可走。",
    task: "给定有向边 AB、AC、BE、CD，用广度优先搜索求 A 到 D 的最短路径",
  },
  ja: {
    name: "経路探索",
    meaning: "通れる経路を調べ、障害物を避けて目的地へ進む道を探します。",
    prompt: "{target} の等コスト地図で最短経路を求め、孤立した部屋は到達不能と表示してください。",
    task: "有向辺 AB、AC、BE、CD を使い、幅優先探索で A から D までの最短経路を求めて",
  },
  es: {
    name: "Búsqueda de rutas",
    meaning: "Busca una ruta transitable que lleve al personaje a su destino sorteando obstáculos.",
    prompt: "En {target} busca la ruta con menos pasos y señala salas inaccesibles.",
    task: "Usa búsqueda en anchura para hallar el camino más corto de A a D con aristas dirigidas AB, AC, BE, CD",
  },
  ko: {
    name: "경로 탐색",
    meaning: "통행 가능한 길을 탐색해 캐릭터가 장애물을 피해 목표에 도달하게 합니다.",
    prompt: "{target}에서 동일 비용 지도의 최단 경로를 찾고 고립된 방을 표시해 주세요.",
    task: "방향 간선 AB, AC, BE, CD에서 너비 우선 탐색으로 A에서 D까지의 최단 경로를 구해 줘",
  },
  fr: {
    name: "Recherche de chemin",
    meaning: "On recherche un itinéraire praticable pour atteindre un but en contournant les obstacles.",
    prompt: "En {target} cherche le chemin en moins de pas et signale les pièces inaccessibles.",
    task: "Trouve par parcours en largeur le plus court chemin de A à D avec les arcs orientés AB, AC, BE, CD",
  },
  tags: "C++ Godot Python Unity C# BFS A* navigation graph",
  related: ['queue', 'breadth-first-search', 'a-star-search', 'tilemap', 'procedural-generation', 'navmesh'],
  demo: () => {
    const edges = ['AB', 'AC', 'BE', 'CD']
    const queue = ['A']
    const visited = new Set(['A'])
    for (const path of queue) {
      if (path.endsWith('D')) return path
      for (const edge of edges) {
        const next = edge.charAt(1)
        if (path.endsWith(edge.charAt(0)) && !visited.has(next)) {
          visited.add(next)
          queue.push(path + next)
        }
      }
    }
    return null
  },
  expected: 'ACD',
} satisfies WordDefinition
