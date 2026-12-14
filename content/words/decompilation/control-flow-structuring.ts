import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 4,
  order: 35,
  en: {
    name: "Control Flow Structuring",
    meaning: "Replace patterns of jumps with readable constructs such as if, else and while.",
    prompt: "Our {target} lesson shows a list of branches for the play button. Render it as if/else and preserve which action follows ready and not-ready.",
    task: "Render the branch [ready,play,wait] as a one-line if/else calling the true and false actions with no braces",
  },
  zh: {
    name: "控制流结构化",
    meaning: "把若干跳转组成的模式还原为 if、else、while 等易读结构。",
    prompt: "{target} 教材里的播放按钮逻辑全是跳转。整理成 if/else，检查就绪和未就绪两条路径的动作都没变。",
    task: "将分支 [ready,play,wait] 写成单行无花括号的 if/else，按真假分别调用相应动作",
  },
  ja: {
    name: "制御フローの構造化",
    meaning: "ジャンプのパターンを if、else、while など読みやすい構造に戻します。",
    prompt: "{target} の再生分岐を if/else に整え準備状態ごとの動作を保ってください。",
    task: "[ready,play,wait] を真偽に応じて各関数を呼ぶ、中括弧なしの 1 行の if/else にして",
  },
  es: {
    name: "Estructuración del flujo de control",
    meaning: "Sustituye patrones de saltos por estructuras legibles como if, else y while.",
    prompt: "En {target} expresa la decisión de reproducción con if/else manteniendo las dos acciones.",
    task: "Expresa [ready,play,wait] en un if/else de una línea sin llaves que llame a la acción verdadera o falsa",
  },
  ko: {
    name: "제어 흐름 구조화",
    meaning: "점프 패턴을 if, else, while처럼 읽기 쉬운 구조로 바꿉니다.",
    prompt: "{target} 재생 분기를 if/else로 정리하고 준비 여부별 동작을 유지해 주세요.",
    task: "[ready,play,wait]를 참과 거짓에 맞는 함수를 호출하는 중괄호 없는 한 줄 if/else로 바꿔 줘",
  },
  fr: {
    name: "Structuration du flot de contrôle",
    meaning: "Des motifs de sauts deviennent des structures lisibles comme if, else et while.",
    prompt: "En {target} reformule le choix de lecture en if/else en conservant les deux actions.",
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
