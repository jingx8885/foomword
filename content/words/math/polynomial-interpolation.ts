import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 11,
  order: 42,
  en: {
    name: "Polynomial Interpolation",
    meaning: "Build a polynomial that passes through all the sample points, then evaluate it between samples.",
    prompt: "Fit the {target} sensor calibration points with Lagrange interpolation. Verify every original sample exactly and warn on extrapolation.",
    task: "Use Lagrange interpolation on (0,1), (1,2), (3,10) and return the value at x=2",
  },
  zh: {
    name: "多项式插值",
    meaning: "构造一条经过所有样本点的多项式曲线，再计算样本之间的值。",
    prompt: "用 {target} 拉格朗日插值补传感器标定点之间的数值。先代回所有已知点核对，超出标定区间要提示。",
    task: "使用拉格朗日插值拟合 (0,1)、(1,2)、(3,10)，返回 x=2 时的函数值",
  },
  ja: {
    name: "多項式補間",
    meaning: "全ての標本点を通る多項式を作って点と点の間の値を求めます。",
    prompt: "{target} でラグランジュ補間を行い元の点を確認し外挿時に警告してください。",
    task: "(0,1), (1,2), (3,10) にラグランジュ補間を適用し x=2 の値を返して",
  },
  es: {
    name: "Interpolación polinómica",
    meaning: "Construye un polinomio que pasa por las muestras y úsalo para evaluar valores intermedios.",
    prompt: "En {target} interpola con Lagrange, verifica los puntos de calibración y avisa al extrapolar.",
    task: "Aplica interpolación de Lagrange a (0,1), (1,2), (3,10) y devuelve el valor en x=2",
  },
  ko: {
    name: "다항식 보간법",
    meaning: "모든 표본점을 지나는 다항식을 만들어 점 사이의 값을 구합니다.",
    prompt: "{target} 라그랑주 보간으로 보정점을 복원하고 외삽 시 경고해 주세요.",
    task: "(0,1), (1,2), (3,10)을 라그랑주 보간하고 x=2에서의 값을 반환해 줘",
  },
  fr: {
    name: "Interpolation polynomiale",
    meaning: "On construit un polynôme passant par les points donnés pour évaluer les valeurs intermédiaires.",
    prompt: "Interpole en {target} par Lagrange, vérifie les points connus et signale l’extrapolation.",
    task: "Applique l’interpolation de Lagrange à (0,1), (1,2), (3,10) et renvoie la valeur en x=2",
  },
  tags: "Python SciPy MATLAB NumPy Lagrange numerical analysis curves",
  related: ['bezier-curve', 'lerp'],
  demo: () => {
    const points = [[0, 1], [1, 2], [3, 10]]
    return points.reduce((sum, [input, output]) => {
      let basis = 1
      for (const [other] of points) {
        if (other !== input) basis *= (2 - other) / (input - other)
      }
      return sum + output * basis
    }, 0)
  },
  expected: 5,
} satisfies WordDefinition
