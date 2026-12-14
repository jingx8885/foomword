import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 7,
  order: 14,
  en: {
    name: "Back Edge",
    meaning: "In a natural loop, a back edge goes from a block to a loop header that dominates it.",
    prompt: "On the {target} loop diagram distinguish the return to the loop header from the exit edge. Label both without changing execution order.",
    task: "Find edges targeting a dominator among AB, BC, CB, CD. Dominators of A,B,C are A, AB, ABC respectively",
  },
  zh: {
    name: "回边",
    meaning: "自然循环中的回边从某个块指向支配它的循环头。",
    prompt: "{target} 循环教学图里回到循环头的边和退出边画成两种样式，执行顺序不要变。",
    task: "在 AB、BC、CB、CD 中找出指向自身支配节点的边。A、B、C 的支配节点集合分别为 A、AB、ABC",
  },
  ja: {
    name: "後退辺",
    meaning: "自然ループでブロックからそれを支配するループ先頭へ戻る辺です。",
    prompt: "{target} のループ図で先頭への戻りと出口を別表示してください。",
    task: "A,B,C の支配節点集合がそれぞれ A,AB,ABC のとき、AB,BC,CB,CD のうち支配節点に戻る辺を探して",
  },
  es: {
    name: "Arista de retroceso",
    meaning: "En un bucle natural, esta arista vuelve desde un bloque a la cabecera que lo domina.",
    prompt: "En {target} distingue en el diagrama el retorno al inicio y la salida del bucle.",
    task: "Busca entre AB, BC, CB, CD las aristas hacia un dominador. Los dominadores de A, B, C son A, AB, ABC respectivamente",
  },
  ko: {
    name: "후퇴 간선",
    meaning: "자연 루프에서 블록을 지배하는 루프 헤더로 돌아가는 간선입니다.",
    prompt: "{target} 반복문에서 헤더로 돌아가는 간선과 종료 간선을 구분해 주세요.",
    task: "A,B,C의 지배 노드 집합이 각각 A,AB,ABC일 때 AB,BC,CB,CD 중 지배 노드로 향하는 간선을 찾아 줘",
  },
  fr: {
    name: "Arc de retour",
    meaning: "Dans une boucle naturelle, cet arc revient vers l’en-tête qui domine le bloc de départ.",
    prompt: "En {target} distingue le retour en tête de boucle de l’arête de sortie.",
    task: "Trouve parmi AB, BC, CB, CD les arcs vers un dominateur. Les dominateurs de A, B, C sont respectivement A, AB, ABC",
  },
  tags: "CFG natural loop compiler LLVM graph",
  related: ['dominator', 'postdominator', 'control-dependence'],
  demo: () => {
    const dominators = new Map([['A', 'A'], ['B', 'AB'], ['C', 'ABC']])
    return ['AB', 'BC', 'CB', 'CD'].filter(edge => dominators.get(edge[0])?.includes(edge[1]))
  },
  expected: ['CB'],
} satisfies WordDefinition
