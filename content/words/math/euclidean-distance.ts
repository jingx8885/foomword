import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 2,
  order: 8,
  en: {
    name: "Euclidean Distance",
    meaning: "Measure the straight-line distance between two points using their coordinate differences.",
    task: "Return the straight-line distance between map markers (2,3) and (7,15)",
  },
  zh: {
    name: "欧氏距离",
    meaning: "根据坐标差计算两点之间的直线距离。",
    task: "返回地图标记 (2,3) 和 (7,15) 之间的直线距离",
  },
  ja: {
    name: "ユークリッド距離",
    meaning: "座標の差から 2 点間の直線距離を測ります。",
    task: "地図のマーカー (2,3) と (7,15) の直線距離を求めて",
  },
  es: {
    name: "Distancia euclídea",
    meaning: "Mide la distancia en línea recta entre dos puntos a partir de las diferencias de coordenadas.",
    task: "Calcula la distancia recta entre los marcadores (2,3) y (7,15) del mapa",
  },
  ko: {
    name: "유클리드 거리",
    meaning: "좌표 차이를 이용해 두 점을 잇는 직선의 길이를 구합니다.",
    task: "지도 표시점 (2,3)과 (7,15) 사이의 직선거리를 구해 줘",
  },
  fr: {
    name: "Distance euclidienne",
    meaning: "Les écarts de coordonnées permettent de mesurer la distance en ligne droite entre deux points.",
    task: "Calcule la distance à vol d’oiseau entre les repères (2,3) et (7,15)",
  },
  tags: "JavaScript Python SciPy geometry L2 norm nearest neighbor",
  related: ['support-vector', 'nearest-neighbor'],
  demo: () => Math.hypot(7 - 2, 15 - 3),
  expected: 13,
} satisfies WordDefinition
