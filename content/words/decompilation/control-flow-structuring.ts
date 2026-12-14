import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 4,
  order: 35,
  en: {
    name: "Control Flow Structuring",
    meaning: "Replace patterns of jumps with readable constructs such as if, else and while.",
    task: "Render the branch [ready,play,wait] as a one-line if/else calling the true and false actions with no braces",
  },
  zh: {
    name: "控制流结构化",
    meaning: "把若干跳转组成的模式还原为 if、else、while 等易读结构。",
    task: "将分支 [ready,play,wait] 写成单行无花括号的 if/else，按真假分别调用相应动作",
  },
  ja: {
    name: "制御フローの構造化",
    meaning: "ジャンプのパターンを if、else、while など読みやすい構造に戻します。",
    task: "[ready,play,wait] を真偽に応じて各関数を呼ぶ、中括弧なしの 1 行の if/else にして",
  },
  es: {
    name: "Estructuración del flujo de control",
    meaning: "Sustituye patrones de saltos por estructuras legibles como if, else y while.",
    task: "Expresa [ready,play,wait] en un if/else de una línea sin llaves que llame a la acción verdadera o falsa",
  },
  ko: {
    name: "제어 흐름 구조화",
    meaning: "점프 패턴을 if, else, while처럼 읽기 쉬운 구조로 바꿉니다.",
    task: "[ready,play,wait]를 참과 거짓에 맞는 함수를 호출하는 중괄호 없는 한 줄 if/else로 바꿔 줘",
  },
  fr: {
    name: "Structuration du flot de contrôle",
    meaning: "Des motifs de sauts deviennent des structures lisibles comme if, else et while.",
    task: "Traduis [ready,play,wait] en if/else sur une ligne sans accolades en appelant l’action du cas vrai ou faux",
  },
  tags: "CFG decompiler pseudocode C Java",
  related: ['control-flow-graph', 'basic-block', 'conditional-branch'],
  demo: () => {
    const [test, yes, no] = ['ready', 'play', 'wait']
    return `if (${test}) ${yes}(); else ${no}();`
  },
  expected: 'if (ready) play(); else wait();',
} satisfies WordDefinition
