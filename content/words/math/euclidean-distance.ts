import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 2,
  order: 8,
  en: {
    name: "Euclidean Distance",
    meaning: "Measure the straight-line distance between two points using their coordinate differences.",
    prompt: "Pins near the corners of the selection box sneak into our radius search. Add a Euclidean distance check in {target} using map coordinates in meters and test points exactly on the circle.",
    task: "Return the straight-line distance between map markers (2,3) and (7,15)",
  },
  zh: {
    name: "欧氏距离",
    meaning: "根据坐标差计算两点之间的直线距离。",
    prompt: "附近搜索把方框四个角的标记也选进来了。在 {target} 里用米制平面坐标算欧氏距离做二次过滤，圆周上的点也要命中。",
    task: "返回地图标记 (2,3) 和 (7,15) 之间的直线距离",
  },
  ja: {
    name: "ユークリッド距離",
    meaning: "座標の差から 2 点間の直線距離を測ります。",
    prompt: "半径検索に矩形の隅のピンまで入ります。{target} でメートル単位の平面座標からユークリッド距離を求めて絞り込み、円周上の点も含めてください。",
    task: "地図のマーカー (2,3) と (7,15) の直線距離を求めて",
  },
  es: {
    name: "Distancia euclídea",
    meaning: "Mide la distancia en línea recta entre dos puntos a partir de las diferencias de coordenadas.",
    prompt: "La búsqueda por radio incluye las esquinas del recuadro. Filtra en {target} por distancia euclídea en coordenadas planas en metros e incluye los puntos de la circunferencia.",
    task: "Calcula la distancia recta entre los marcadores (2,3) y (7,15) del mapa",
  },
  ko: {
    name: "유클리드 거리",
    meaning: "좌표 차이를 이용해 두 점을 잇는 직선의 길이를 구합니다.",
    prompt: "반경 검색에 사각형 모서리의 핀까지 포함돼요. {target}에서 미터 단위 평면 좌표로 유클리드 거리를 구해 걸러 내고 원 위의 점은 포함해 주세요.",
    task: "지도 표시점 (2,3)과 (7,15) 사이의 직선거리를 구해 줘",
  },
  fr: {
    name: "Distance euclidienne",
    meaning: "Les écarts de coordonnées permettent de mesurer la distance en ligne droite entre deux points.",
    prompt: "La recherche par rayon inclut les coins du rectangle. Filtre en {target} par distance euclidienne sur des coordonnées planes en mètres et conserve les points du cercle.",
    task: "Calcule la distance à vol d’oiseau entre les repères (2,3) et (7,15)",
  },
  tags: "JavaScript Python SciPy geometry L2 norm nearest neighbor",
  related: ['support-vector', 'nearest-neighbor'],
  demo: () => Math.hypot(7 - 2, 15 - 3),
  expected: 13,
} satisfies WordDefinition
