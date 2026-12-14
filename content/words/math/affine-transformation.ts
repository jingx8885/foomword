import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 8,
  order: 12,
  en: {
    name: "Affine Transformation",
    meaning: "Apply a linear map followed by a translation to move, scale, shear or rotate points.",
    task: "Scale point (3,4) about the origin by (2,3), then translate by (5,−1) and return the new point",
  },
  zh: {
    name: "仿射变换",
    meaning: "先做线性变换，再平移，可以实现点的移动、缩放、错切或旋转。",
    task: "将点 (3,4) 以原点为中心按 (2,3) 缩放，再平移 (5,−1)，返回新坐标",
  },
  ja: {
    name: "アフィン変換",
    meaning: "線形変換の後に平行移動を行い、点を拡大、縮小、回転、せん断、移動します。",
    task: "点 (3,4) を原点中心に (2,3) 倍し、(5,−1) だけ平行移動した座標を返して",
  },
  es: {
    name: "Transformación afín",
    meaning: "Combina una transformación lineal con una traslación para escalar, girar, sesgar o desplazar puntos.",
    task: "Escala el punto (3,4) respecto al origen por (2,3), trasládalo por (5,−1) y devuelve las nuevas coordenadas",
  },
  ko: {
    name: "아핀 변환",
    meaning: "선형 변환 뒤에 평행 이동을 적용해 점을 확대하거나 회전하고 기울이거나 옮깁니다.",
    task: "점 (3,4)를 원점 기준으로 (2,3)배 확대하고 (5,−1)만큼 평행 이동한 좌표를 반환해 줘",
  },
  fr: {
    name: "Transformation affine",
    meaning: "Une application linéaire suivie d’une translation permet de redimensionner, tourner, cisailler ou déplacer des points.",
    task: "Applique au point (3,4) une mise à l’échelle (2,3) autour de l’origine, puis une translation (5,−1), et renvoie ses coordonnées",
  },
  tags: "CSS SVG Canvas JavaScript Python OpenCV transform geometry",
  related: ['skeletal-animation', 'quaternion', 'matrix-multiplication', 'determinant', 'eigenvalue'],
  demo: () => {
    const scale = [2, 3]
    const offset = [5, -1]
    return [3, 4].map((value, index) => value * scale[index] + offset[index])
  },
  expected: [11, 11],
} satisfies WordDefinition
