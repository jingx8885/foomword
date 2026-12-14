import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 2,
  order: 36,
  en: {
    name: "Pseudocode",
    meaning: "Describe an algorithm in readable steps without requiring the syntax of a specific language.",
    task: "Render [ADD,score,5] as pseudocode in the form “target ← target + amount”",
  },
  zh: {
    name: "伪代码",
    meaning: "用易读步骤描述算法，不拘泥于特定编程语言的语法。",
    task: "按“目标 ← 目标 + 增量”的格式把 [ADD,score,5] 写成伪代码",
  },
  ja: {
    name: "擬似コード",
    meaning: "特定の言語の構文に縛られず、アルゴリズムを分かりやすい手順で表します。",
    task: "[ADD,score,5] を「対象 ← 対象 + 増分」の擬似コードで表して",
  },
  es: {
    name: "Pseudocódigo",
    meaning: "Describe un algoritmo en pasos legibles sin exigir la sintaxis de un lenguaje concreto.",
    task: "Escribe [ADD,score,5] como pseudocódigo de la forma «destino ← destino + cantidad»",
  },
  ko: {
    name: "의사 코드",
    meaning: "특정 언어의 문법에 얽매이지 않고 알고리즘을 읽기 쉬운 단계로 표현합니다.",
    task: "[ADD,score,5]를 “대상 ← 대상 + 증가량” 형태의 의사 코드로 바꿔 줘",
  },
  fr: {
    name: "Pseudo-code",
    meaning: "Le pseudo-code décrit un algorithme en étapes lisibles sans imposer de syntaxe particulière.",
    task: "Traduis [ADD,score,5] en pseudo-code de la forme « cible ← cible + quantité »",
  },
  tags: "decompiler algorithm C Python IR",
  related: ['decompilation', 'disassembly', 'intermediate-representation'],
  demo: () => {
    const [operation, target, amount] = ['ADD', 'score', '5']
    if (operation === 'ADD') return `${target} ← ${target} + ${amount}`
  },
  expected: 'score ← score + 5',
} satisfies WordDefinition
