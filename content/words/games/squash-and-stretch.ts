import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 5,
  order: 40,
  en: {
    name: "Squash and Stretch",
    meaning: "Compress one axis and stretch the other to suggest a flexible object with consistent size.",
    prompt: "The {target} ball inflates when flattened. Derive vertical scale from horizontal scale to preserve its apparent area throughout the bounce.",
    task: "For a 2D bouncing ball with horizontal scales [0.8,1,1.25], return the vertical scales that preserve area",
  },
  zh: {
    name: "挤压与拉伸",
    meaning: "压缩一个方向并拉长另一个方向，让物体保持大小感且富有弹性。",
    prompt: "{target} 弹球压扁后看着像变胖了。根据横向缩放反算纵向比例，弹跳全程保持面积不变。",
    task: "二维弹球的水平缩放依次是 [0.8,1,1.25]，返回保持面积不变所需的垂直缩放",
  },
  ja: {
    name: "つぶしと伸ばし",
    meaning: "一方を縮め他方を伸ばし、大きさを保ちながら弾力を出します。",
    prompt: "{target} で横倍率から縦倍率を求め球の面積を保ってください。",
    task: "弾む 2D の球の横倍率 [0.8,1,1.25] に対し面積を一定に保つ縦倍率を返して",
  },
  es: {
    name: "Compresión y estiramiento",
    meaning: "Comprime un eje y estira el otro para sugerir elasticidad sin perder tamaño aparente.",
    prompt: "En {target} calcula la escala vertical a partir de la horizontal para conservar el área.",
    task: "Para una pelota 2D con escalas horizontales [0.8,1,1.25], devuelve las escalas verticales que conservan el área",
  },
  ko: {
    name: "스쿼시 앤 스트레치",
    meaning: "한 축을 줄이고 다른 축을 늘려 크기감을 유지하며 탄력을 표현합니다.",
    prompt: "{target} 공의 가로 배율에서 세로를 계산해 면적을 일정하게 해 주세요.",
    task: "2D 공의 가로 배율이 [0.8,1,1.25]일 때 넓이를 유지할 세로 배율을 반환해 줘",
  },
  fr: {
    name: "Écrasement et étirement",
    meaning: "Comprimer un axe et étirer l’autre donne de l’élasticité tout en préservant la taille apparente.",
    prompt: "En {target} déduis l’échelle verticale de l’horizontale pour conserver l’aire.",
    task: "Pour une balle 2D d’échelles horizontales [0.8,1,1.25], renvoie les échelles verticales qui préservent l’aire",
  },
  tags: "Godot Unity JavaScript animation scale elasticity game feel",
  related: ['hitstop', 'impact-frame', 'screen-shake'],
  demo: () => [0.8, 1, 1.25].map(horizontal => 1 / horizontal),
  expected: [1.25, 1, 0.8],
} satisfies WordDefinition
