import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 2,
  order: 3,
  en: {
    name: "Hitbox",
    meaning: "A simple shape around a game object lets you test contact cheaply.",
    prompt: "The {target} pickup triggers in transparent sprite margins. Fit the hitbox to the visible item and add a debug outline for edge contact.",
    task: "Test whether a 4×3 box at (0,0) overlaps a 2×2 box at (3,2), using top-left corners",
  },
  zh: {
    name: "碰撞判定框",
    meaning: "用简单形状包围游戏物体，快速判断是否接触。",
    prompt: "{target} 收集物的透明边缘也能触发拾取。把判定框缩到可见区域，加个调试轮廓检查贴边情况。",
    task: "用左上角定位，判断 (0,0) 的 4×3 矩形与 (3,2) 的 2×2 矩形是否重叠",
  },
  ja: {
    name: "当たり判定",
    meaning: "物体を単純な図形で囲み、接触を素早く判定します。",
    prompt: "{target} で透明部分を判定から外し輪郭を可視化してください。",
    task: "左上を基準に (0,0) の 4×3 の矩形と (3,2) の 2×2 の矩形が重なるか判定して",
  },
  es: {
    name: "Caja de colisión",
    meaning: "Una figura sencilla alrededor de un objeto permite detectar contactos con poco cálculo.",
    prompt: "Ajusta la caja en {target} a la parte visible y dibuja su contorno de prueba.",
    task: "Usa las esquinas superiores izquierdas para comprobar si el rectángulo de 4×3 en (0,0) se solapa con el de 2×2 en (3,2)",
  },
  ko: {
    name: "히트박스",
    meaning: "물체를 단순한 도형으로 감싸 적은 연산으로 접촉을 판정합니다.",
    prompt: "{target}에서 투명 여백을 판정에서 빼고 경계선을 표시해 주세요.",
    task: "왼쪽 위 모서리 기준으로 (0,0)의 4×3 직사각형과 (3,2)의 2×2 직사각형이 겹치는지 판정해 줘",
  },
  fr: {
    name: "Zone de collision",
    meaning: "Une forme simple autour de l’objet permet de détecter les contacts à faible coût.",
    prompt: "En {target} limite la boîte à la zone visible et trace son contour de contrôle.",
    task: "Avec le coin supérieur gauche pour repère, vérifie si le rectangle 4×3 en (0,0) chevauche celui de 2×2 en (3,2)",
  },
  tags: "Unity C# JavaScript Phaser Godot Lua LÖVE AABB collision 2D",
  related: ['raycasting', 'collision-layer', 'trigger-volume', 'rigid-body'],
  demo: () => {
    const first = { left: 0, top: 0, width: 4, height: 3 }
    const second = { left: 3, top: 2, width: 2, height: 2 }
    return first.left < second.left + second.width && second.left < first.left + first.width
      && first.top < second.top + second.height && second.top < first.top + first.height
  },
  expected: true,
} satisfies WordDefinition
