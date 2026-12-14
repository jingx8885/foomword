import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 7,
  order: 1,
  en: {
    name: "Raycasting",
    meaning: "Send an invisible ray through a scene to find the first object in its path.",
    prompt: "Our {target} platformer highlights walls behind the player. Cast right from x={input}, ignore hits behind the origin and mark only the nearest wall.",
    task: "Cast a ray right from x={input} and return the distance to the first wall among x=[8,1,5]",
  },
  zh: {
    name: "射线检测",
    meaning: "沿指定方向发出一条虚拟射线，找出最先碰到的物体。",
    prompt: "{target} 平台游戏把角色身后的墙也高亮了。从 x={input} 向右做射线检测，忽略身后的交点，只标出最近的墙。",
    task: "从 x={input} 向右发射射线，返回到 x=[8,1,5] 中第一面墙的距离",
  },
  ja: {
    name: "レイキャスト",
    meaning: "シーンに見えない半直線を飛ばし、最初に当たる物体を探します。",
    prompt: "{target} で x={input} から右へレイを飛ばし、背後を除いて最寄りの壁だけ示してください。",
    task: "x={input} から右にレイを飛ばし、壁 x=[8,1,5] のうち最初に当たる壁までの距離を返して",
  },
  es: {
    name: "Lanzamiento de rayos",
    meaning: "Lanza un rayo invisible para localizar el primer objeto en su trayectoria.",
    prompt: "En {target} lanza un rayo a la derecha desde x={input} e ilumina solo la pared más cercana que esté delante.",
    task: "Lanza un rayo hacia la derecha desde x={input} y devuelve la distancia a la primera pared entre x=[8,1,5]",
  },
  ko: {
    name: "레이캐스팅",
    meaning: "장면에 보이지 않는 반직선을 쏴서 처음 닿는 물체를 찾습니다.",
    prompt: "{target}에서 x={input}부터 오른쪽으로 레이를 쏴 뒤쪽을 빼고 가장 가까운 벽만 표시해 주세요.",
    task: "x={input}에서 오른쪽으로 레이를 쏘고 x=[8,1,5]의 벽 중 처음 만나는 벽까지의 거리를 반환해 줘",
  },
  fr: {
    name: "Lancer de rayon",
    meaning: "Un rayon invisible repère le premier objet sur sa trajectoire.",
    prompt: "En {target} trace un rayon à droite depuis x={input} et marque uniquement le premier mur devant le joueur.",
    task: "Lance un rayon vers la droite depuis x={input} et renvoie la distance au premier mur rencontré parmi x=[8,1,5]",
  },
  tags: "Godot GDScript C# Unity C++ Unreal Lua Roblox physics picking",
  related: ['hitbox', 'collision-layer', 'trigger-volume', 'rigid-body'],
  trial: {
    variable: "x",
    initial: 2,
    alternatives: {"4":1,"6":2},
  },
  effect: [
    "From x = {input}, the first wall to the right is {value} units away.",
    "从 x = {input} 向右看，最近的墙距离起点 {value} 个单位。",
    "x = {input} から右の最初の壁までの距離は {value}。",
    "Desde x = {input}, la primera pared a la derecha está a {value} unidades.",
    "x = {input}에서 오른쪽 첫 벽까지 거리는 {value}입니다.",
    "Depuis x = {input}, le premier mur à droite est à {value} unités.",
  ],
  demo: (origin = 2) => {
    const distances = [8, 1, 5].map(wall => wall - origin)
    return Math.min(...distances.filter(distance => distance >= 0))
  },
  expected: 3,
} satisfies WordDefinition
