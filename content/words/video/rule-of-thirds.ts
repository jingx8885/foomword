import type { VideoDefinition } from '../../types'

export default {
  phase: 3,
  order: 21,
  name: ["Rule of Thirds","三分法","三分割構図","Regla de los tercios","삼분할 구도","Règle des tiers"],
  meaning: [
    "Put the subject near a line or intersection of an imaginary three-by-three grid.",
    "把视觉重点放在九宫格的分割线或交点附近。",
    "画面を三等分した線や交点に主役を置きます。",
    "Sitúa el foco visual cerca de las líneas de una cuadrícula de tercios.",
    "삼등분 선이나 교차점에 시선을 모읍니다.",
    "Place le sujet sur les lignes ou intersections d’une grille de tiers.",
  ],
  cue: [
    "Place her eyes at the upper left third. She looks right into the open platform.",
    "眼睛落在左上三分交点，她看向右边，把空站台留在视线前方。",
    "目を左上の交点に置き、右の空いたホームを見る。",
    "Ojos en el cruce superior izquierdo. Mira hacia el andén abierto a la derecha.",
    "눈을 왼쪽 위 교차점에 놓고 오른쪽 빈 승강장을 바라본다.",
    "Yeux au croisement supérieur gauche, regard vers le quai libre à droite.",
  ],
  tags: "镜头语言 构图 九宫格 三分构图 留白 composition",
  related: ["low-angle","extreme-close-up","high-angle"],
} satisfies VideoDefinition
