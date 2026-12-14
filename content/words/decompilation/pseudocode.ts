import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 2,
  order: 36,
  en: {
    name: "Pseudocode",
    meaning: "Describe an algorithm in readable steps without requiring the syntax of a specific language.",
    prompt: "Show the {target} score update in language-neutral pseudocode for the lesson. Use one assignment arrow and descriptive names instead of temporary IDs.",
    task: "Render [ADD,score,5] as pseudocode in the form “target ← target + amount”",
  },
  zh: {
    name: "伪代码",
    meaning: "用易读步骤描述算法，不拘泥于特定编程语言的语法。",
    prompt: "{target} 计分课程要展示不依赖语言的伪代码。用赋值箭头和有含义的变量名把更新写清楚，别留临时编号。",
    task: "按“目标 ← 目标 + 增量”的格式把 [ADD,score,5] 写成伪代码",
  },
  ja: {
    name: "擬似コード",
    meaning: "特定の言語の構文に縛られず、アルゴリズムを分かりやすい手順で表します。",
    prompt: "{target} の得点処理を意味のある名前と代入矢印の疑似コードにしてください。",
    task: "[ADD,score,5] を「対象 ← 対象 + 増分」の擬似コードで表して",
  },
  es: {
    name: "Pseudocódigo",
    meaning: "Describe un algoritmo en pasos legibles sin exigir la sintaxis de un lenguaje concreto.",
    prompt: "En {target} muestra la puntuación en pseudocódigo con nombres claros y flecha de asignación.",
    task: "Escribe [ADD,score,5] como pseudocódigo de la forma «destino ← destino + cantidad»",
  },
  ko: {
    name: "의사 코드",
    meaning: "특정 언어의 문법에 얽매이지 않고 알고리즘을 읽기 쉬운 단계로 표현합니다.",
    prompt: "{target} 점수 갱신을 설명적인 이름과 할당 화살표로 의사 코드화해 주세요.",
    task: "[ADD,score,5]를 “대상 ← 대상 + 증가량” 형태의 의사 코드로 바꿔 줘",
  },
  fr: {
    name: "Pseudo-code",
    meaning: "Le pseudo-code décrit un algorithme en étapes lisibles sans imposer de syntaxe particulière.",
    prompt: "En {target} affiche le score en pseudo-code avec noms explicites et flèche d’affectation.",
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
