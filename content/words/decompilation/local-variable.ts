import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Local Variable",
    meaning: "A name that holds a value within a limited scope.",
    prompt: "In the {target} arithmetic teaching tool, name the intermediate sum subtotal. Check that two calls to the expression use independent local values.",
    task: "f(x) = { subtotal = x + 1; return 2 × subtotal } · f(2), f(5)",
  },
  zh: {
    name: "局部变量",
    meaning: "只在特定作用域内使用的变量。",
    prompt: "给 {target} 算术教学器里的中间和起名 subtotal。用两组不同输入连续求值，确认局部变量不会在两次调用间串值。",
    task: "f(x) = { subtotal = x + 1; return 2 × subtotal } · f(2), f(5)",
  },
  ja: {
    name: "ローカル変数",
    meaning: "特定の範囲だけで使える変数です。",
    prompt: "{target} の算数教材で中間和を subtotal とし、2 回の呼び出しで独立か確認してください。",
    task: "f(x) = { subtotal = x + 1; return 2 × subtotal } · f(2), f(5)",
  },
  es: {
    name: "Variable local",
    meaning: "Nombre de valor limitado a un ámbito.",
    prompt: "En la calculadora didáctica en {target} llama subtotal a la suma y verifica dos llamadas independientes.",
    task: "f(x) = { subtotal = x + 1; return 2 × subtotal } · f(2), f(5)",
  },
  ko: {
    name: "지역 변수",
    meaning: "특정 범위에서만 쓰는 변수예요.",
    prompt: "{target} 산수 교재에서 중간합을 subtotal로 명명하고 두 호출의 독립성을 확인해 주세요.",
    task: "f(x) = { subtotal = x + 1; return 2 × subtotal } · f(2), f(5)",
  },
  fr: {
    name: "Variable locale",
    meaning: "Variable limitée à une portée donnée.",
    prompt: "Dans le calculateur pédagogique en {target}, nomme la somme subtotal et vérifie l’indépendance de deux appels.",
    task: "f(x) = { subtotal = x + 1; return 2 × subtotal } · f(2), f(5)",
  },
  tags: "toy compiler arithmetic scope 局部变量",
  related: ['data-flow-analysis', 'type-recovery', 'function-signature'],
  demo: () => {
    const calls = [2,5]
    return calls.map(input => {
      const subtotal = input+1
      return subtotal*2
    })
  },
  expected: [6,12],
} satisfies WordDefinition
