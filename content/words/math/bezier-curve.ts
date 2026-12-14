import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 12,
  order: 13,
  en: {
    name: "Bézier Curve",
    meaning: "Control points shape a smooth parametric path used in vector graphics and animation.",
    task: "Evaluate a quadratic Bézier at t=0.5 with start (0,0), control (2,6) and end (8,0)",
  },
  zh: {
    name: "贝塞尔曲线",
    meaning: "用控制点定义平滑的参数曲线，常用于矢量绘图和动画路径。",
    task: "二次贝塞尔曲线起点为 (0,0)、控制点为 (2,6)、终点为 (8,0)，求 t=0.5 时的坐标",
  },
  ja: {
    name: "ベジェ曲線",
    meaning: "制御点で滑らかな曲線を作り、ベクター画像やアニメーションの軌道に使います。",
    task: "始点 (0,0)、制御点 (2,6)、終点 (8,0) の 2 次ベジェ曲線で t=0.5 の座標を計算して",
  },
  es: {
    name: "Curva de Bézier",
    meaning: "Los puntos de control definen una trayectoria suave para gráficos vectoriales y animaciones.",
    task: "Evalúa en t=0.5 la curva cuadrática de Bézier con inicio (0,0), control (2,6) y final (8,0)",
  },
  ko: {
    name: "베지에 곡선",
    meaning: "제어점으로 벡터 그래픽이나 애니메이션에 쓰는 매끄러운 경로를 만듭니다.",
    task: "시작점 (0,0), 제어점 (2,6), 끝점 (8,0)인 이차 베지에 곡선에서 t=0.5일 때 좌표를 구해 줘",
  },
  fr: {
    name: "Courbe de Bézier",
    meaning: "Des points de contrôle dessinent une trajectoire lisse pour le graphisme vectoriel et l’animation.",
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
