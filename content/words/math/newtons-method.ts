import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 6,
  order: 35,
  en: {
    name: "Newton’s Method",
    meaning: "Estimate a root by replacing the current guess with the x-intercept of the tangent line.",
    prompt: "The {target} root solver loops near a flat slope. Bound Newton iterations, stop on a small residual and handle a near-zero derivative.",
    task: "Starting from x=3, perform two Newton steps for x²−5=0 and round the final x to four decimals",
  },
  zh: {
    name: "牛顿法",
    meaning: "用当前点切线与横轴的交点作为下一次估计，逐步逼近函数零点。",
    prompt: "{target} 求根器在平坦处一直迭代。牛顿法加迭代上限，残差够小就停，导数接近零单独处理。",
    task: "从 x=3 开始，对 x²−5=0 迭代两次牛顿法，将最终 x 保留四位小数",
  },
  ja: {
    name: "ニュートン法",
    meaning: "現在の推定点での接線と x 軸の交点を次の推定値として根に近づきます。",
    prompt: "{target} のニュートン法に回数上限と残差判定を入れ、微分がゼロ付近なら分けてください。",
    task: "x=3 から x²−5=0 にニュートン法を 2 回適用し、最後の x を小数第 4 位まで丸めて",
  },
  es: {
    name: "Método de Newton",
    meaning: "Aproxima una raíz usando la intersección de la tangente con el eje x como siguiente estimación.",
    prompt: "Limita Newton en {target}, controla el residuo y trata derivadas casi nulas.",
    task: "Desde x=3, aplica dos pasos de Newton a x²−5=0 y redondea la x final a cuatro decimales",
  },
  ko: {
    name: "뉴턴 방법",
    meaning: "현재 추정점의 접선과 x축이 만나는 곳을 다음 추정값으로 삼아 근을 찾습니다.",
    prompt: "{target} 뉴턴법에 반복 한도와 잔차 기준을 두고 미분값이 0에 가까울 때 처리해 주세요.",
    task: "x=3에서 시작해 x²−5=0에 뉴턴 방법을 두 번 적용하고 최종 x를 소수점 넷째 자리까지 반올림해 줘",
  },
  fr: {
    name: "Méthode de Newton",
    meaning: "À chaque étape, l’intersection de la tangente avec l’axe des x devient la nouvelle estimation de la racine.",
    prompt: "En {target} borne Newton, teste le résidu et traite les dérivées presque nulles.",
    task: "Depuis x=3, applique deux étapes de Newton à x²−5=0 et arrondis le dernier x à quatre décimales",
  },
  tags: "Python SciPy Julia calculus Newton-Raphson root solver",
  related: ['bisection-method', 'floating-point-tolerance'],
  demo: () => {
    let guess = 3
    for (let step = 0; step < 2; step++) {
      guess -= (guess ** 2 - 5) / (2 * guess)
    }
    return Number(guess.toFixed(4))
  },
  expected: 2.2381,
} satisfies WordDefinition
