import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 7,
  order: 1,
  en: {
    name: "Raycasting",
    meaning: "Send an invisible ray through a scene to find the first object in its path.",
    task: "Cast a ray right from x=2 and return the distance to the first wall among x=[8,1,5]",
  },
  zh: {
    name: "射线检测",
    meaning: "沿指定方向发出一条虚拟射线，找出最先碰到的物体。",
    task: "从 x=2 向右发射射线，返回到 x=[8,1,5] 中第一面墙的距离",
  },
  ja: {
    name: "レイキャスト",
    meaning: "シーンに見えない半直線を飛ばし、最初に当たる物体を探します。",
    task: "x=2 から右にレイを飛ばし、壁 x=[8,1,5] のうち最初に当たる壁までの距離を返して",
  },
  es: {
    name: "Lanzamiento de rayos",
    meaning: "Lanza un rayo invisible para localizar el primer objeto en su trayectoria.",
    task: "Lanza un rayo hacia la derecha desde x=2 y devuelve la distancia a la primera pared entre x=[8,1,5]",
  },
  ko: {
    name: "레이캐스팅",
    meaning: "장면에 보이지 않는 반직선을 쏴서 처음 닿는 물체를 찾습니다.",
    task: "x=2에서 오른쪽으로 레이를 쏘고 x=[8,1,5]의 벽 중 처음 만나는 벽까지의 거리를 반환해 줘",
  },
  fr: {
    name: "Lancer de rayon",
    meaning: "Un rayon invisible repère le premier objet sur sa trajectoire.",
    task: "Lance un rayon vers la droite depuis x=2 et renvoie la distance au premier mur rencontré parmi x=[8,1,5]",
  },
  tags: "Godot GDScript C# Unity C++ Unreal Lua Roblox physics picking",
  related: ['hitbox', 'collision-layer', 'trigger-volume', 'rigid-body'],
  trial: {
    variable: "x",
    initial: 2,
    alternatives: {"4":1,"6":2},
  },
  demo: (origin = 2) => {
    const distances = [8, 1, 5].map(wall => wall - origin)
    return Math.min(...distances.filter(distance => distance >= 0))
  },
  expected: 3,
} satisfies WordDefinition
