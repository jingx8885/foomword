import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 3,
  order: 33,
  en: {
    name: "Numerical Differentiation",
    meaning: "Estimate the local rate of change of a function from nearby samples.",
    task: "Estimate the derivative of x³ at x=2 with a central difference and step size 0.5",
  },
  zh: {
    name: "数值微分",
    meaning: "根据邻近采样点估算函数在某处的变化率。",
    task: "用步长 0.5 的中心差分估算 x³ 在 x=2 处的导数",
  },
  ja: {
    name: "数値微分",
    meaning: "近くの点での関数値から、その場所での変化率を推定します。",
    task: "刻み幅 0.5 の中心差分で x=2 における x³ の微分係数を求めて",
  },
  es: {
    name: "Derivación numérica",
    meaning: "Estima la tasa de cambio local de una función a partir de muestras cercanas.",
    task: "Estima la derivada de x³ en x=2 con diferencia central y paso 0.5",
  },
  ko: {
    name: "수치 미분",
    meaning: "인접한 표본으로 함수의 국소적인 변화율을 추정합니다.",
    task: "간격 0.5인 중심 차분으로 x=2에서 x³의 미분계수를 추정해 줘",
  },
  fr: {
    name: "Dérivation numérique",
    meaning: "Des valeurs voisines permettent d’estimer le taux de variation local d’une fonction.",
    task: "Estime la dérivée de x³ en x=2 par différence centrée avec un pas de 0.5",
  },
  tags: "Python NumPy SciPy calculus finite difference derivative",
  related: ['gradient-descent', 'mean-squared-error', 'linear-regression'],
  demo: () => {
    const point = 2
    const step = 0.5
    return ((point + step) ** 3 - (point - step) ** 3) / (2 * step)
  },
  expected: 12.25,
} satisfies WordDefinition
