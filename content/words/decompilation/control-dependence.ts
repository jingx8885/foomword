import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 4,
  order: 40,
  en: {
    name: "Control Dependence",
    meaning: "A block depends on a branch if the branch outcome determines whether that block runs.",
    task: "A selects between the only paths ABD and ACD. List blocks executed on exactly one path, in alphabetical order",
  },
  zh: {
    name: "控制依赖",
    meaning: "一个代码块是否执行取决于某个分支的结果时，它就控制依赖于该分支。",
    task: "A 在仅有的两条路径 ABD 和 ACD 之间选择，按字母顺序列出仅在其中一条路径上执行的块",
  },
  ja: {
    name: "制御依存",
    meaning: "分岐結果がブロックを実行するかどうかを決めるとき、その分岐への制御依存があります。",
    task: "A が二つの経路 ABD と ACD を選ぶ場合に片方だけで実行されるブロックをアルファベット順で返して",
  },
  es: {
    name: "Dependencia de control",
    meaning: "Un bloque depende de una rama cuando su resultado determina si se ejecuta el bloque.",
    task: "A elige entre las únicas rutas ABD y ACD. Enumera por orden alfabético los bloques que solo aparecen en una de ellas",
  },
  ko: {
    name: "제어 의존성",
    meaning: "분기 결과가 블록의 실행 여부를 결정하면 그 블록은 분기에 제어 의존성을 가집니다.",
    task: "A가 유일한 두 경로 ABD와 ACD 중 하나를 고를 때 한 경로에서만 실행되는 블록을 알파벳순으로 나열해 줘",
  },
  fr: {
    name: "Dépendance de contrôle",
    meaning: "Un bloc dépend d’un branchement lorsque le résultat de ce dernier décide de son exécution.",
    task: "A choisit entre les seuls chemins ABD et ACD. Liste par ordre alphabétique les blocs présents sur un seul chemin",
  },
  tags: "CFG compiler control dependency graph C Java",
  related: ['dominator', 'back-edge', 'postdominator', 'short-circuit-evaluation', 'conditional-branch'],
  demo: () => {
    const paths = ['ABD', 'ACD']
    const nodes = new Set(paths.join(''))
    return [...nodes].filter(node => paths.filter(path => path.includes(node)).length === 1).sort()
  },
  expected: ['B', 'C'],
} satisfies WordDefinition
