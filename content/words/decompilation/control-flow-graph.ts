import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 3,
  order: 1,
  en: {
    name: "Control Flow Graph",
    meaning: "Each node is a block of code. Arrows show where execution can go next.",
    prompt: "Draw the {target} lesson’s diamond graph. Label both branch edges and highlight the first shared step after they merge.",
    task: "List the directed edges as AB-style strings if A branches to B or C and both lead to D",
  },
  zh: {
    name: "控制流图",
    meaning: "每个节点代表一段代码，箭头指向下一步可能执行的代码块。",
    prompt: "{target} 教学页的菱形流程图看不清。把两条分支的条件标在边上，高亮汇合后第一个共同步骤。",
    task: "A 分支到 B 或 C，二者都通向 D，按 AB 这样的格式列出有向边",
  },
  ja: {
    name: "制御フローグラフ",
    meaning: "ノードはコードの塊を、矢印は次に進める先を表します。",
    prompt: "{target} の教材で分岐に条件を付け、合流点を強調してください。",
    task: "A から B または C に分岐し、両方から D に進む場合の有向辺を AB 形式で列挙して",
  },
  es: {
    name: "Grafo de flujo de control",
    meaning: "Los nodos representan bloques de código y las flechas indican los posibles pasos siguientes.",
    prompt: "Dibuja el rombo en {target} con condiciones y destaca el primer paso común.",
    task: "Enumera las aristas en formato AB si A lleva a B o C y ambos llevan a D",
  },
  ko: {
    name: "제어 흐름 그래프",
    meaning: "노드는 코드 블록이고 화살표는 다음에 실행할 수 있는 블록을 가리킵니다.",
    prompt: "{target} 교재의 두 갈래 조건을 표시하고 합류점을 강조해 주세요.",
    task: "A에서 B 또는 C로 분기하고 둘 다 D로 이어질 때 방향 간선을 AB 형식으로 나열해 줘",
  },
  fr: {
    name: "Graphe de flot de contrôle",
    meaning: "Les nœuds représentent des blocs de code et les flèches indiquent les suites possibles.",
    prompt: "En {target} étiquette les branches du losange et souligne la première étape commune.",
    task: "Liste les arcs au format AB si A mène à B ou C et que tous deux mènent à D",
  },
  tags: "CFG LLVM C C++ Java Python graph compiler",
  related: ['basic-block', 'conditional-branch', 'control-flow-structuring'],
  demo: () => {
    const blocks = { A: ['B', 'C'], B: ['D'], C: ['D'], D: [] }
    return Object.entries(blocks).flatMap(([start, ends]) => ends.map(end => start + end))
  },
  expected: ['AB', 'AC', 'BD', 'CD'],
} satisfies WordDefinition
