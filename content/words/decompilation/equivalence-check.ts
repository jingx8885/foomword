import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Equivalence Check",
    meaning: "Compare behavior under given conditions. A few matching tests alone are not a proof.",
    prompt: "In our {target} algebra worksheet, compare the original and expanded expression at negative, zero and positive inputs. Show the first mismatch without claiming a general proof.",
    task: "(x + 2) × 4 vs 4x + 8 · x = [−1,0,1,5]",
  },
  zh: {
    name: "等价性检查",
    meaning: "在约定条件下比较两种表达的行为，有限样例一致不代表一般性证明。",
    prompt: "用 {target} 给代数练习页加展开式核对。负数、零、正数各测一遍，显示首个不一致的输入，样例通过不要写成已证明。",
    task: "(x + 2) × 4 vs 4x + 8 · x = [−1,0,1,5]",
  },
  ja: {
    name: "等価性検査",
    meaning: "同じ条件で結果を比べます。少数の例だけでは証明になりません。",
    prompt: "{target} の代数教材で展開前後を負、零、正で比べ、最初の不一致を出してください。",
    task: "(x + 2) × 4 vs 4x + 8 · x = [−1,0,1,5]",
  },
  es: {
    name: "Comprobación de equivalencia",
    meaning: "Compara resultados bajo condiciones dadas. Algunos casos no son una prueba general.",
    prompt: "En la ficha de álgebra en {target} compara ambas formas con negativos, cero y positivos y señala la primera diferencia.",
    task: "(x + 2) × 4 vs 4x + 8 · x = [−1,0,1,5]",
  },
  ko: {
    name: "동등성 검사",
    meaning: "주어진 조건의 결과를 비교해요. 일부 예시만으로 증명되지는 않아요.",
    prompt: "{target} 대수 연습에서 전개 전후를 음수, 0, 양수로 비교하고 첫 차이를 알려 주세요.",
    task: "(x + 2) × 4 vs 4x + 8 · x = [−1,0,1,5]",
  },
  fr: {
    name: "Vérification d’équivalence",
    meaning: "Compare les résultats sous conditions. Quelques cas ne constituent pas une preuve.",
    prompt: "Dans la fiche d’algèbre en {target}, compare les formes pour des valeurs négatives, nulles et positives et indique le premier écart.",
    task: "(x + 2) × 4 vs 4x + 8 · x = [−1,0,1,5]",
  },
  tags: "arithmetic expression equality 等价验证",
  related: ['pseudocode', 'decompilation', 'constant-folding'],
  demo: () => {
    return [-1,0,1,5].map(value => (value+2)*4 === value*4+8)
  },
  expected: [true,true,true,true],
} satisfies WordDefinition
