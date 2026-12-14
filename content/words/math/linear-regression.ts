import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 1,
  order: 28,
  en: {
    name: "Linear Regression",
    meaning: "Fit a linear relationship between input features and a numeric target.",
    task: "Fit a least-squares line to (1,3), (2,5), (3,7) and predict y at x=5",
  },
  zh: {
    name: "线性回归",
    meaning: "用输入特征的线性组合加上截距来拟合数值型目标。",
    task: "用最小二乘法拟合 (1,3)、(2,5)、(3,7) 并预测 x=5 时的 y",
  },
  ja: {
    name: "線形回帰",
    meaning: "入力の特徴量と予測したい数値との関係を線形モデルで近似します。",
    task: "(1,3)、(2,5)、(3,7) に最小二乗法で直線を当てはめ、x=5 での y を予測して",
  },
  es: {
    name: "Regresión lineal",
    meaning: "Ajusta una relación lineal entre los atributos de entrada y una variable numérica.",
    task: "Ajusta una recta por mínimos cuadrados a (1,3), (2,5), (3,7) y predice y para x=5",
  },
  ko: {
    name: "선형 회귀",
    meaning: "입력 특성과 수치형 목표 사이의 관계를 선형 모델로 근사합니다.",
    task: "(1,3), (2,5), (3,7)에 최소제곱법으로 직선을 맞추고 x=5에서 y를 예측해 줘",
  },
  fr: {
    name: "Régression linéaire",
    meaning: "On ajuste une relation linéaire entre les caractéristiques d’entrée et une cible numérique.",
    task: "Ajuste une droite par moindres carrés à (1,3), (2,5), (3,7) et prédis y pour x=5",
  },
  tags: "Python scikit-learn R statistics OLS prediction ML",
  related: ['gradient-descent', 'mean-squared-error', 'numerical-differentiation'],
  demo: () => {
    const points = [[1, 3], [2, 5], [3, 7]]
    const meanX = points.reduce((sum, [input]) => sum + input, 0) / points.length
    const meanY = points.reduce((sum, [, output]) => sum + output, 0) / points.length
    const cross = points.reduce((sum, [input, output]) => sum + (input - meanX) * (output - meanY), 0)
    const squared = points.reduce((sum, [input]) => sum + (input - meanX) ** 2, 0)
    return meanY + cross / squared * (5 - meanX)
  },
  expected: 11,
} satisfies WordDefinition
