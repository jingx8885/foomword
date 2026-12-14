import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 8,
  order: 9,
  en: {
    name: "Determinant",
    meaning: "For a square matrix, this number gives the signed volume scale. Zero means the transformation collapses a dimension.",
    prompt: "Mirrored SVGs export with reversed paths. Use the determinant of the linear part of each {target} transform to flag reflections and report collapsed shapes separately.",
    task: "Calculate the determinant of the 2D transformation [[2,3],[4,1]]",
  },
  zh: {
    name: "行列式",
    meaning: "方阵的行列式给出体积的有向缩放倍数，为零表示变换压缩了至少一个维度。",
    prompt: "SVG 镜像后导出的路径方向反了。让 {target} 导出器检查变换矩阵线性部分的行列式，标记发生翻转的图形，退化成线或点的单独报出来。",
    task: "计算平面变换矩阵 [[2,3],[4,1]] 的行列式",
  },
  ja: {
    name: "行列式",
    meaning: "正方行列による体積の変化率を符号付きで表します。0 なら次元が落ちます。",
    prompt: "SVG を鏡映すると書き出したパスの向きが逆になります。{target} で変換の線形部分の行列式から反転を検出し、線や点に潰れた図形は別に報告してください。",
    task: "平面変換 [[2,3],[4,1]] の行列式を計算して",
  },
  es: {
    name: "Determinante",
    meaning: "Mide el factor de escala del volumen con signo de una matriz cuadrada. Si es cero se pierde dimensión.",
    prompt: "Al reflejar un SVG se invierten los trazados. En el exportador en {target}, usa el determinante de la parte lineal para identificar reflexiones y separa las formas degeneradas.",
    task: "Calcula el determinante de la transformación 2D [[2,3],[4,1]]",
  },
  ko: {
    name: "행렬식",
    meaning: "정사각 행렬이 부피를 바꾸는 비율을 부호와 함께 나타냅니다. 0이면 차원이 줄어듭니다.",
    prompt: "SVG를 좌우 반전하면 내보낸 경로 방향이 바뀌어요. {target}에서 변환의 선형 부분에 대한 행렬식으로 반전을 감지하고 선이나 점으로 축소된 도형은 따로 표시해 주세요.",
    task: "평면 변환 [[2,3],[4,1]]의 행렬식을 계산해 줘",
  },
  fr: {
    name: "Déterminant",
    meaning: "Il donne le facteur de volume signé d’une matrice carrée. Un déterminant nul indique une perte de dimension.",
    prompt: "Les tracés SVG changent de sens après une symétrie. Utilise le déterminant de la partie linéaire des transformations en {target} pour signaler les réflexions et isoler les formes dégénérées.",
    task: "Calcule le déterminant de la transformation plane [[2,3],[4,1]]",
  },
  tags: "Python NumPy MATLAB linear algebra determinant invertible",
  related: ['matrix-multiplication', 'eigenvalue', 'affine-transformation'],
  demo: () => {
    const [[topLeft, topRight], [bottomLeft, bottomRight]] = [[2, 3], [4, 1]]
    return topLeft * bottomRight - topRight * bottomLeft
  },
  expected: -10,
} satisfies WordDefinition
