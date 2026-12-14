import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 7,
  order: 6,
  en: {
    name: "Cross Product",
    meaning: "Two nonparallel 3D vectors give a perpendicular vector whose length is the area of their parallelogram.",
    task: "Find the unnormalized surface normal [2,0,0] × [0,3,1] in right-handed coordinates",
  },
  zh: {
    name: "叉积",
    meaning: "两个不平行三维向量的叉积垂直于两者，其长度等于它们张成的平行四边形面积。",
    task: "在右手坐标系中计算 [2,0,0] × [0,3,1]，得到未归一化的表面法向量",
  },
  ja: {
    name: "外積",
    meaning: "平行でない二つの 3D ベクトルに垂直で、長さが両者の張る平行四辺形の面積に等しいベクトルです。",
    task: "右手系で面の法線 [2,0,0] × [0,3,1] を正規化せず求めて",
  },
  es: {
    name: "Producto vectorial",
    meaning: "Para dos vectores 3D no paralelos da un vector perpendicular cuya longitud es el área del paralelogramo que forman.",
    task: "Calcula la normal sin normalizar [2,0,0] × [0,3,1] en un sistema de mano derecha",
  },
  ko: {
    name: "외적",
    meaning: "평행하지 않은 두 3차원 벡터에 수직인 벡터로, 길이는 두 벡터가 만드는 평행사변형의 넓이입니다.",
    task: "오른손 좌표계에서 [2,0,0] × [0,3,1]로 법선 벡터를 구하고 정규화하지 말고 반환해 줘",
  },
  fr: {
    name: "Produit vectoriel",
    meaning: "Deux vecteurs 3D non parallèles donnent un vecteur perpendiculaire dont la norme est l’aire de leur parallélogramme.",
    task: "Dans un repère direct, calcule la normale [2,0,0] × [0,3,1] sans la normaliser",
  },
  tags: "GLSL C++ Python NumPy Three.js geometry normal 3D",
  related: ['dot-product', 'trigonometry'],
  demo: () => {
    const [ax, ay, az] = [2, 0, 0]
    const [bx, by, bz] = [0, 3, 1]
    return [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx]
  },
  expected: [0, -2, 6],
} satisfies WordDefinition
