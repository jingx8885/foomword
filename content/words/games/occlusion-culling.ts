import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 6,
  order: 44,
  en: {
    name: "Occlusion Culling",
    meaning: "Skip drawing objects completely hidden behind nearer geometry.",
    prompt: "Skip props fully hidden by walls in {target}. Keep partially visible props to prevent popping at doorways.",
    task: "On one screen row a nearer wall covers x=2 through 6. Return the visible object spans from [[0,1],[3,5],[5,8]], keeping partial overlaps intact",
  },
  zh: {
    name: "遮挡剔除",
    meaning: "跳过被更近物体完全挡住的对象，减少绘制开销。",
    prompt: "{target} 房间里完全被墙挡住的布景不用画。门边只露一角的也要保留，别突然消失。",
    task: "屏幕一行上，前方的墙遮住 x=2 到 6。返回 [[0,1],[3,5],[5,8]] 中仍可见的物体区间，部分遮挡的保留原区间",
  },
  ja: {
    name: "オクルージョンカリング",
    meaning: "手前の物に完全に隠れた物体の描画を省きます。",
    prompt: "{target} で完全に隠れた物だけ除き扉から一部見える物は残してください。",
    task: "画面の 1 行で壁が x=2 から 6 を覆うとき、[[0,1],[3,5],[5,8]] で見える物の区間を返して。一部が隠れても元の区間を保って",
  },
  es: {
    name: "Descarte por oclusión",
    meaning: "Omite objetos completamente tapados por geometría más cercana.",
    prompt: "En {target} omite solo objetos totalmente ocultos tras paredes y conserva los visibles en parte.",
    task: "Una pared cubre de x=2 a 6 en una fila. Devuelve los intervalos visibles de [[0,1],[3,5],[5,8]] sin recortar los parcialmente ocultos",
  },
  ko: {
    name: "오클루전 컬링",
    meaning: "앞쪽의 물체에 완전히 가려진 객체는 그리지 않습니다.",
    prompt: "{target}에서 벽에 완전히 가려진 것만 제외하고 일부 보이는 것은 남겨 주세요.",
    task: "화면 한 줄에서 벽이 x=2부터 6까지 가릴 때 [[0,1],[3,5],[5,8]] 중 보이는 물체의 구간을 반환하고 일부만 가리면 원래 구간을 유지해 줘",
  },
  fr: {
    name: "Élimination par occlusion",
    meaning: "On ignore les objets entièrement cachés par une surface plus proche.",
    prompt: "En {target} masque seulement les objets entièrement cachés derrière les murs.",
    task: "Sur une ligne un mur couvre de x=2 à 6. Renvoie les intervalles visibles de [[0,1],[3,5],[5,8]] sans tronquer ceux partiellement cachés",
  },
  tags: "Unity Godot Unreal C++ rendering visibility 3D performance",
  related: ['frustum-culling', 'level-of-detail'],
  demo: () => [[0, 1], [3, 5], [5, 8]].filter(([left, right]) => left < 2 || right > 6),
  expected: [[0, 1], [5, 8]],
} satisfies WordDefinition
