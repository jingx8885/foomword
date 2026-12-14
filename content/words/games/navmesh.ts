import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 4,
  order: 21,
  en: {
    name: "NavMesh",
    meaning: "Connected walkable polygons describe where a character can move.",
    prompt: "The {target} guide accepts destinations outside walkable space. Check the clicked point against the navigation mesh before requesting a route.",
    task: "In a triangular walkable face with vertices (0,0),(4,0),(0,4), test points (1,2) and (3,3)",
  },
  zh: {
    name: "导航网格",
    meaning: "用彼此连接的可行走多边形描述角色能够通行的区域。",
    prompt: "{target} 向导接受了不可走区域的目的地。寻路前先检查点击位置是否落在导航网格内，越界就提示重选。",
    task: "导航面顶点为 (0,0)、(4,0)、(0,4)，判断 (1,2) 和 (3,3) 是否在此三角形内",
  },
  ja: {
    name: "ナビメッシュ",
    meaning: "歩ける多角形をつないでキャラクターが移動できる場所を表します。",
    prompt: "{target} で経路計算前にクリック地点がナビメッシュ内か確認してください。",
    task: "頂点 (0,0),(4,0),(0,4) の歩行可能な三角形に (1,2) と (3,3) が含まれるか判定して",
  },
  es: {
    name: "Malla de navegación",
    meaning: "Polígonos transitables conectados describen por dónde puede moverse un personaje.",
    prompt: "En {target} valida el destino contra la malla navegable antes de calcular la ruta.",
    task: "Comprueba si (1,2) y (3,3) están dentro del triángulo transitable de vértices (0,0),(4,0),(0,4)",
  },
  ko: {
    name: "내비게이션 메시",
    meaning: "연결된 이동 가능 다각형들로 캐릭터가 다닐 수 있는 곳을 표현합니다.",
    prompt: "{target} 경로 계산 전 클릭 지점이 내비메시에 포함되는지 확인해 주세요.",
    task: "꼭짓점 (0,0),(4,0),(0,4)인 이동 가능 삼각형 안에 (1,2)와 (3,3)이 있는지 판정해 줘",
  },
  fr: {
    name: "Maillage de navigation",
    meaning: "Des polygones praticables reliés décrivent les zones où un personnage peut circuler.",
    prompt: "En {target} vérifie que la destination est sur le maillage avant de chercher la route.",
    task: "Teste si (1,2) et (3,3) appartiennent au triangle praticable de sommets (0,0),(4,0),(0,4)",
  },
  tags: "Unity Unreal C++ C# Godot navigation mesh pathfinding",
  related: ['tilemap', 'procedural-generation', 'pathfinding'],
  demo: () => [[1, 2], [3, 3]].map(([left = 0, top = 0]) => left >= 0 && top >= 0 && left + top <= 4),
  expected: [true, false],
} satisfies WordDefinition
