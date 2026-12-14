import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 4,
  order: 31,
  en: {
    name: "Nearest Neighbor",
    meaning: "Find the example closest to a query according to a chosen distance measure.",
    task: "Among (0,0), (4,4) and (8,2), return the point closest to (5,3) by Euclidean distance",
  },
  zh: {
    name: "最近邻",
    meaning: "按指定的距离度量，从样本中找出与查询点最接近的一个。",
    task: "在 (0,0)、(4,4)、(8,2) 中返回与 (5,3) 欧氏距离最近的点",
  },
  ja: {
    name: "最近傍",
    meaning: "指定した距離の測り方で、問い合わせ点に最も近い標本を選びます。",
    task: "(0,0)、(4,4)、(8,2) のうち (5,3) とのユークリッド距離が最短の点を返して",
  },
  es: {
    name: "Vecino más cercano",
    meaning: "Identifica el ejemplo más cercano a una consulta con la distancia elegida.",
    task: "De (0,0), (4,4) y (8,2), devuelve el punto más cercano a (5,3) según la distancia euclídea",
  },
  ko: {
    name: "최근접 이웃",
    meaning: "선택한 거리 기준으로 질의점에 가장 가까운 표본을 찾습니다.",
    task: "(0,0), (4,4), (8,2) 중 (5,3)과의 유클리드 거리가 가장 짧은 점을 반환해 줘",
  },
  fr: {
    name: "Plus proche voisin",
    meaning: "On cherche l’exemple le plus proche d’une requête selon la distance choisie.",
    task: "Parmi (0,0), (4,4) et (8,2), renvoie le point le plus proche de (5,3) au sens de la distance euclidienne",
  },
  tags: "Python scikit-learn KNN search distance ML",
  related: ['support-vector', 'euclidean-distance'],
  demo: () => {
    const points = [[0, 0], [4, 4], [8, 2]]
    const distances = points.map(([left, top]) => Math.hypot(left - 5, top - 3))
    return points[distances.indexOf(Math.min(...distances))]
  },
  expected: [4, 4],
} satisfies WordDefinition
