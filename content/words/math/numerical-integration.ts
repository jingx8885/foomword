import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 7,
  order: 34,
  en: {
    name: "Numerical Integration",
    meaning: "Approximate a definite integral by adding contributions from smaller intervals.",
    prompt: "Estimate travel distance from sampled speed in {target}. Integrate each interval with the trapezoid rule and account for uneven timestamps.",
    task: "Estimate the integral of x² from 0 to 2 with two equal trapezoids",
  },
  zh: {
    name: "数值积分",
    meaning: "将区间分成小段，累加每段的近似积分来估算定积分。",
    prompt: "用 {target} 根据速度采样估算里程。相邻点做梯形积分，时间间隔按真实时间戳算。",
    task: "将 [0,2] 等分为两段，用梯形法估算 x² 在该区间的积分",
  },
  ja: {
    name: "数値積分",
    meaning: "区間を細かく分け、各部分の寄与を足し合わせて定積分を近似します。",
    prompt: "{target} で速度を台形積分し不均一な時刻から距離を求めてください。",
    task: "0 から 2 までの x² の積分を、幅の等しい 2 個の台形で近似して",
  },
  es: {
    name: "Integración numérica",
    meaning: "Aproxima una integral definida sumando las contribuciones de intervalos más pequeños.",
    prompt: "Integra la velocidad en {target} con trapecios y tiempos irregulares para hallar distancia.",
    task: "Estima la integral de x² de 0 a 2 con dos trapecios de igual anchura",
  },
  ko: {
    name: "수치 적분",
    meaning: "구간을 잘게 나누고 각 구간의 기여분을 더해 정적분을 근사합니다.",
    prompt: "{target}로 불규칙한 시각의 속도를 사다리꼴 적분해 거리를 구해 주세요.",
    task: "폭이 같은 사다리꼴 2개를 써서 0부터 2까지 x²의 적분을 근사해 줘",
  },
  fr: {
    name: "Intégration numérique",
    meaning: "On approche une intégrale définie en additionnant les contributions de petits intervalles.",
    prompt: "En {target} estime la distance par trapèzes sur des vitesses à intervalles irréguliers.",
    task: "Estime l’intégrale de x² de 0 à 2 avec deux trapèzes de même largeur",
  },
  tags: "Python SciPy NumPy calculus quadrature trapezoidal rule",
  related: ['monte-carlo-simulation', 'expected-value'],
  demo: () => {
    const step = (2 - 0) / 2
    let area = 0
    for (let left = 0; left < 2; left += step) {
      area += (left ** 2 + (left + step) ** 2) * step / 2
    }
    return area
  },
  expected: 3,
} satisfies WordDefinition
