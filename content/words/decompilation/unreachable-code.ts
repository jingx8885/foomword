import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 11,
  order: 27,
  en: {
    name: "Unreachable Code",
    meaning: "Code is unreachable if no path from the entry can lead to it.",
    prompt: "In the {target} lesson’s flowchart dim steps that cannot be reached from the start. Keep reachable branches visible even if a sample skips them.",
    task: "Starting at A, find unreachable blocks among ABCDE given directed edges AB, BC, DE",
  },
  zh: {
    name: "不可达代码",
    meaning: "从入口沿任何路径都走不到的代码。",
    prompt: "{target} 教材流程图里，把从起点无法到达的步骤置灰。某次演示没走到但实际可达的分支不要灰掉。",
    task: "从 A 出发，已知有向边 AB、BC、DE，找出 ABCDE 中不可达的块",
  },
  ja: {
    name: "到達不能コード",
    meaning: "入口からどの経路を通っても到達できないコードです。",
    prompt: "{target} の図で開始から到達不能な点だけ薄くしてください。",
    task: "A から有向辺 AB, BC, DE をたどるとき、ABCDE のうち到達不能なブロックを探して",
  },
  es: {
    name: "Código inalcanzable",
    meaning: "Ningún camino desde la entrada llega a ese código.",
    prompt: "En {target} atenúa solo pasos inalcanzables desde el inicio, no ramas omitidas por un ejemplo.",
    task: "Desde A, busca los bloques inalcanzables de ABCDE con aristas dirigidas AB, BC, DE",
  },
  ko: {
    name: "도달 불가능 코드",
    meaning: "입구에서 어떤 경로를 따라도 도달할 수 없는 코드입니다.",
    prompt: "{target} 흐름도에서 시작점에서 도달할 수 없는 단계만 흐리게 해 주세요.",
    task: "A에서 시작해 방향 간선 AB, BC, DE를 따라갈 때 ABCDE 중 도달할 수 없는 블록을 찾아 줘",
  },
  fr: {
    name: "Code inaccessible",
    meaning: "Aucun chemin depuis l’entrée ne mène à ce code.",
    prompt: "En {target} grise uniquement les étapes inaccessibles depuis le départ.",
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
