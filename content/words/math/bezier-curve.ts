import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 12,
  order: 13,
  en: {
    name: "Bézier Curve",
    meaning: "Control points shape a smooth parametric path used in vector graphics and animation.",
    prompt: "The reward icon flies straight through the score label. Route it along a quadratic Bézier curve in {target}, expose the control point to designers and keep both endpoints fixed on resize.",
    task: "Evaluate a quadratic Bézier at t=0.5 with start (0,0), control (2,6) and end (8,0)",
  },
  zh: {
    name: "贝塞尔曲线",
    meaning: "用控制点定义平滑的参数曲线，常用于矢量绘图和动画路径。",
    prompt: "奖励图标飞向背包时会挡住分数。把 {target} 里的飞行轨迹改成二次贝塞尔曲线，让设计师能调控制点，窗口缩放后起点和落点仍要对准图标。",
    task: "二次贝塞尔曲线起点为 (0,0)、控制点为 (2,6)、终点为 (8,0)，求 t=0.5 时的坐标",
  },
  ja: {
    name: "ベジェ曲線",
    meaning: "制御点で滑らかな曲線を作り、ベクター画像やアニメーションの軌道に使います。",
    prompt: "報酬アイコンがスコア表示を横切ります。{target} で二次ベジェ曲線に沿わせ、制御点を調整できるようにし、リサイズ後も始点と終点を各アイコンに合わせてください。",
    task: "始点 (0,0)、制御点 (2,6)、終点 (8,0) の 2 次ベジェ曲線で t=0.5 の座標を計算して",
  },
  es: {
    name: "Curva de Bézier",
    meaning: "Los puntos de control definen una trayectoria suave para gráficos vectoriales y animaciones.",
    prompt: "El premio tapa el marcador al volar. Traza una curva Bézier cuadrática en {target}, deja ajustar el punto de control y conserva los anclajes al redimensionar.",
    task: "Evalúa en t=0.5 la curva cuadrática de Bézier con inicio (0,0), control (2,6) y final (8,0)",
  },
  ko: {
    name: "베지에 곡선",
    meaning: "제어점으로 벡터 그래픽이나 애니메이션에 쓰는 매끄러운 경로를 만듭니다.",
    prompt: "보상 아이콘이 날아갈 때 점수를 가려요. {target}에서 이차 베지어 곡선을 적용하고 제어점을 조절할 수 있게 해 주세요. 크기를 바꿔도 양 끝은 아이콘에 맞춰 주세요.",
    task: "시작점 (0,0), 제어점 (2,6), 끝점 (8,0)인 이차 베지에 곡선에서 t=0.5일 때 좌표를 구해 줘",
  },
  fr: {
    name: "Courbe de Bézier",
    meaning: "Des points de contrôle dessinent une trajectoire lisse pour le graphisme vectoriel et l’animation.",
    prompt: "La récompense masque le score en vol. Utilise une courbe de Bézier quadratique en {target}, rends le point de contrôle réglable et conserve les ancrages au redimensionnement.",
    task: "Évalue à t=0.5 la courbe de Bézier quadratique de départ (0,0), de contrôle (2,6) et d’arrivée (8,0)",
  },
  tags: "Bezier SVG CSS Canvas JavaScript geometry animation curve",
  related: ['lerp', 'easing', 'tween', 'keyframe', 'polynomial-interpolation'],
  demo: () => {
    const start = [0, 0]
    const control = [2, 6]
    const end = [8, 0]
    const time = 0.5
    return start.map((value, index) =>
      (1 - time) ** 2 * value + 2 * time * (1 - time) * control[index] + time ** 2 * end[index])
  },
  expected: [3, 3],
} satisfies WordDefinition
