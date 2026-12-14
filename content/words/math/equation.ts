import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Equation",
    meaning: "An equality relating values, often with an unknown to solve for.",
    prompt: "Given the invoice total and fixed fee, solve for unit cost in {target}. Substitute the result back and flag inconsistent totals.",
    task: "3x + 5 = 29 → x",
  },
  zh: {
    name: "方程",
    meaning: "用等式表达数量关系，可以求出其中的未知量。",
    prompt: "用 {target} 根据账单总额和固定服务费反推单价。把单价代回原式核对，金额对不上的单独标记。",
    task: "3x + 5 = 29 → x",
  },
  ja: {
    name: "方程式",
    meaning: "未知量を含む数量関係を等式で表します。",
    prompt: "{target} で総額と手数料から単価を求め、代入して照合してください。",
    task: "3x + 5 = 29 → x",
  },
  es: {
    name: "Ecuación",
    meaning: "Igualdad que relaciona cantidades y posibles incógnitas.",
    prompt: "Despeja en {target} el precio sin la tarifa fija y verifica el total por sustitución.",
    task: "3x + 5 = 29 → x",
  },
  ko: {
    name: "방정식",
    meaning: "미지수를 포함하는 양의 관계를 등식으로 써요.",
    prompt: "{target}로 총액과 수수료에서 단가를 역산하고 대입해 확인해 주세요.",
    task: "3x + 5 = 29 → x",
  },
  fr: {
    name: "Équation",
    meaning: "Égalité reliant des valeurs et des inconnues.",
    prompt: "Retrouve le prix unitaire en {target} après frais et vérifie par substitution.",
    task: "3x + 5 = 29 → x",
  },
  tags: "algebra solve 方程",
  related: ['variable', 'constraint', 'objective-function'],
  demo: () => {
    const total = 29
    const fee = 5
    return (total-fee)/3
  },
  expected: 8,
} satisfies WordDefinition
