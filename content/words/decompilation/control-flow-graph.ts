import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 3,
  order: 1,
  en: {
    name: "Control Flow Graph",
    meaning: "Each node is a block of code. Arrows show where execution can go next.",
    task: "List the directed edges as AB-style strings if A branches to B or C and both lead to D",
  },
  zh: {
    name: "控制流图",
    meaning: "每个节点代表一段代码，箭头指向下一步可能执行的代码块。",
    task: "A 分支到 B 或 C，二者都通向 D，按 AB 这样的格式列出有向边",
  },
  ja: {
    name: "制御フローグラフ",
    meaning: "ノードはコードの塊を、矢印は次に進める先を表します。",
    task: "A から B または C に分岐し、両方から D に進む場合の有向辺を AB 形式で列挙して",
  },
  es: {
    name: "Grafo de flujo de control",
    meaning: "Los nodos representan bloques de código y las flechas indican los posibles pasos siguientes.",
    task: "Enumera las aristas en formato AB si A lleva a B o C y ambos llevan a D",
  },
  ko: {
    name: "제어 흐름 그래프",
    meaning: "노드는 코드 블록이고 화살표는 다음에 실행할 수 있는 블록을 가리킵니다.",
    task: "A에서 B 또는 C로 분기하고 둘 다 D로 이어질 때 방향 간선을 AB 형식으로 나열해 줘",
  },
  fr: {
    name: "Graphe de flot de contrôle",
    meaning: "Les nœuds représentent des blocs de code et les flèches indiquent les suites possibles.",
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
