import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 5,
  order: 32,
  en: {
    name: "Bisection Method",
    meaning: "Find a root of a continuous function by repeatedly halving an interval that brackets a sign change.",
    prompt: "Our {target} calibration curve crosses zero between 1 and 2. Bisect until the interval meets tolerance and reject endpoints that do not bracket a root.",
    task: "Bracket the positive root of x²−2 by bisecting [1,2] three times and return the final interval",
  },
  zh: {
    name: "二分法",
    meaning: "对两端函数值异号的连续函数区间反复二分，逐步逼近零点。",
    prompt: "{target} 标定曲线在 1 到 2 之间过零。二分缩小区间直到达到精度，端点同号时先提示不能保证有根。",
    task: "从 [1,2] 开始二分三次，返回包含 x²−2 正根的最终区间",
  },
  ja: {
    name: "二分法",
    meaning: "連続関数の符号が両端で異なる区間を繰り返し半分にして、根に近づきます。",
    prompt: "{target} で 1～2 を二分し精度内で停止、同符号なら警告してください。",
    task: "[1,2] を 3 回二分し、x²−2 の正の根を含む最後の区間を返して",
  },
  es: {
    name: "Método de bisección",
    meaning: "Acota una raíz de una función continua partiendo por la mitad un intervalo con cambio de signo.",
    prompt: "En {target} biseca entre 1 y 2 hasta la tolerancia y comprueba el cambio de signo.",
    task: "Haz tres bisecciones desde [1,2] y devuelve el intervalo final que contiene la raíz positiva de x²−2",
  },
  ko: {
    name: "이분법",
    meaning: "연속 함수의 부호가 바뀌는 구간을 반복해서 절반으로 나누며 근을 찾습니다.",
    prompt: "{target}로 1과 2 사이를 이분하고 부호 변화와 허용 오차를 확인해 주세요.",
    task: "[1,2]에서 세 번 이분해 x²−2의 양의 근이 들어 있는 최종 구간을 반환해 줘",
  },
  fr: {
    name: "Méthode de dichotomie",
    meaning: "Pour trouver un zéro d’une fonction continue, on divise en deux un intervalle où le signe change.",
    prompt: "En {target} procède par dichotomie entre 1 et 2 en contrôlant signe et tolérance.",
    task: "À partir de [1,2], effectue trois dichotomies et renvoie le dernier intervalle contenant la racine positive de x²−2",
  },
  tags: "Python SciPy MATLAB root finding numerical analysis",
  related: ['newtons-method', 'floating-point-tolerance'],
  demo: () => {
    let lower = 1
    let upper = 2
    for (let step = 0; step < 3; step++) {
      const middle = (lower + upper) / 2
      if (middle ** 2 < 2) lower = middle
      else upper = middle
    }
    return [lower, upper]
  },
  expected: [1.375, 1.5],
} satisfies WordDefinition
