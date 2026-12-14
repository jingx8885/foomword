import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 11,
  order: 27,
  en: {
    name: "Unreachable Code",
    meaning: "Code is unreachable if no path from the entry can lead to it.",
    task: "Starting at A, find unreachable blocks among ABCDE given directed edges AB, BC, DE",
  },
  zh: {
    name: "不可达代码",
    meaning: "从入口沿任何路径都走不到的代码。",
    task: "从 A 出发，已知有向边 AB、BC、DE，找出 ABCDE 中不可达的块",
  },
  ja: {
    name: "到達不能コード",
    meaning: "入口からどの経路を通っても到達できないコードです。",
    task: "A から有向辺 AB, BC, DE をたどるとき、ABCDE のうち到達不能なブロックを探して",
  },
  es: {
    name: "Código inalcanzable",
    meaning: "Ningún camino desde la entrada llega a ese código.",
    task: "Desde A, busca los bloques inalcanzables de ABCDE con aristas dirigidas AB, BC, DE",
  },
  ko: {
    name: "도달 불가능 코드",
    meaning: "입구에서 어떤 경로를 따라도 도달할 수 없는 코드입니다.",
    task: "A에서 시작해 방향 간선 AB, BC, DE를 따라갈 때 ABCDE 중 도달할 수 없는 블록을 찾아 줘",
  },
  fr: {
    name: "Code inaccessible",
    meaning: "Aucun chemin depuis l’entrée ne mène à ce code.",
    task: "En partant de A avec les arcs AB, BC, DE, trouve les blocs inaccessibles parmi ABCDE",
  },
  tags: "CFG graph compiler Java LLVM",
  related: ['dead-code-elimination', 'common-subexpression-elimination'],
  demo: () => {
    const reached = new Set(['A'])
    for (const node of reached) {
      for (const edge of ['AB', 'BC', 'DE']) if (edge[0] === node) reached.add(edge[1])
    }
    return [...'ABCDE'].filter(node => !reached.has(node))
  },
  expected: ['D', 'E'],
} satisfies WordDefinition
