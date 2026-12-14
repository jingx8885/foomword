import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 5,
  order: 31,
  en: {
    name: "Frustum Culling",
    meaning: "Skip objects completely outside the camera’s viewing volume before drawing.",
    prompt: "Skip {target} scene objects outside the camera frustum and verify objects intersecting a clipping plane do not disappear early.",
    task: "On the camera axis, keep point depths in [0.5,2,7,15] between near=1 and far=10",
  },
  zh: {
    name: "视锥剔除",
    meaning: "在绘制前跳过完全处于相机可视范围之外的物体。",
    prompt: "{target} 场景里相机看不到的物体别提交绘制。包围盒和裁剪面相交时要保留，别提前消失。",
    task: "点均在相机前方中轴线上，从深度 [0.5,2,7,15] 中保留近面 1 到远面 10 之间的点",
  },
  ja: {
    name: "視錐台カリング",
    meaning: "カメラの可視範囲から完全に外れた物体を描画前に除外します。",
    prompt: "{target} の視錐台外を除き、境界と交差する物体は残してください。",
    task: "カメラの前方軸上の深度 [0.5,2,7,15] のうちニア面 1 とファー面 10 の間の値を返して",
  },
  es: {
    name: "Descarte por volumen de visión",
    meaning: "Omite antes del dibujo los objetos totalmente fuera del volumen visible de la cámara.",
    prompt: "En {target} descarta objetos fuera del frustum y conserva los que cortan el límite.",
    task: "Entre las profundidades [0.5,2,7,15] del eje frontal de la cámara conserva las situadas entre el plano cercano 1 y el lejano 10",
  },
  ko: {
    name: "시야 절두체 컬링",
    meaning: "카메라 시야 밖에 완전히 벗어난 물체를 그리기 전에 제외합니다.",
    prompt: "{target} 절두체 밖만 제외하고 경계에 걸친 물체는 유지해 주세요.",
    task: "카메라 앞쪽 축 위의 깊이 [0.5,2,7,15] 중 근평면 1과 원평면 10 사이만 남겨 줘",
  },
  fr: {
    name: "Élimination hors champ",
    meaning: "Avant le rendu, on écarte les objets entièrement hors du volume visible de la caméra.",
    prompt: "En {target} élimine le hors-champ mais garde les objets qui coupent le plan limite.",
    task: "Sur l’axe avant de la caméra, garde les profondeurs de [0.5,2,7,15] entre le plan proche 1 et le plan lointain 10",
  },
  tags: "Three.js WebGL C++ Unity camera 3D rendering performance",
  related: ['occlusion-culling', 'level-of-detail'],
  demo: () => [0.5, 2, 7, 15].filter(depth => depth >= 1 && depth <= 10),
  expected: [2, 7],
} satisfies WordDefinition
