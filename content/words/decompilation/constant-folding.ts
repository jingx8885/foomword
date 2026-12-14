import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 3,
  order: 22,
  en: {
    name: "Constant Folding",
    meaning: "Evaluate a constant part of an expression early to make the remaining code simpler.",
    task: "Fold only the numeric product in “width + 6 * 7” and return the simplified expression",
  },
  zh: {
    name: "常量折叠",
    meaning: "提前计算表达式中的常量部分，简化剩余代码。",
    task: "只折叠“width + 6 * 7”中的数字乘积，返回简化表达式",
  },
  ja: {
    name: "定数畳み込み",
    meaning: "式の定数部分を先に計算して残りのコードを簡潔にします。",
    task: "「width + 6 * 7」の数値の積だけを計算して簡略化した式を返して",
  },
  es: {
    name: "Plegado de constantes",
    meaning: "Calcula por adelantado la parte constante para simplificar la expresión.",
    task: "Simplifica «width + 6 * 7» calculando solo el producto numérico",
  },
  ko: {
    name: "상수 폴딩",
    meaning: "식의 상수 부분을 미리 계산해 나머지 코드를 단순하게 만듭니다.",
    task: "“width + 6 * 7”에서 숫자 곱셈만 계산한 간단한 식을 반환해 줘",
  },
  fr: {
    name: "Repliement de constantes",
    meaning: "Le calcul anticipé de la partie constante simplifie l’expression.",
    task: "Simplifie « width + 6 * 7 » en évaluant uniquement le produit numérique",
  },
  tags: "optimization IR C++ JavaScript LLVM",
  related: ['constant-propagation', 'copy-propagation'],
  demo: () => 'width + 6 * 7'.replace(/(\d+) \* (\d+)/, (_match, left, right) => String(Number(left) * Number(right))),
  expected: 'width + 42',
} satisfies WordDefinition
