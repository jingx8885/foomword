import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 1,
  order: 11,
  en: {
    name: "Conditional Branch",
    meaning: "A test decides which of two possible paths runs next.",
    prompt: "The {target} number sorter routes zero with negative values. Test both branch outcomes and make the zero case explicit.",
    task: "Route [-2,0,7] to block A for negative values and B otherwise. Return the labels",
  },
  zh: {
    name: "条件分支",
    meaning: "根据条件判断，选择接下来执行的两条路径之一。",
    prompt: "{target} 数字分类器把 0 分到了负数。画清条件两边的去向，单独给零补一个测试。",
    task: "把 [-2,0,7] 中的负数导向 A 块，其余导向 B 块，返回标签数组",
  },
  ja: {
    name: "条件分岐",
    meaning: "条件判定の結果で二つの経路のどちらへ進むかを決めます。",
    prompt: "{target} の負数分岐で 0 を分け両方の経路を試してください。",
    task: "[-2,0,7] の負数を A、それ以外を B に振り分けてラベルを返して",
  },
  es: {
    name: "Salto condicional",
    meaning: "Una prueba decide cuál de dos caminos se ejecuta a continuación.",
    prompt: "En {target} revisa la rama negativa y prueba explícitamente el cero.",
    task: "Envía los negativos de [-2,0,7] a A y el resto a B. Devuelve las etiquetas",
  },
  ko: {
    name: "조건 분기",
    meaning: "조건을 검사해 다음에 실행할 두 경로 중 하나를 고릅니다.",
    prompt: "{target} 음수 분기에서 0을 구분하고 양쪽 경로를 검사해 주세요.",
    task: "[-2,0,7]에서 음수는 A로, 나머지는 B로 보내고 레이블 목록을 반환해 줘",
  },
  fr: {
    name: "Branchement conditionnel",
    meaning: "Un test détermine lequel des deux chemins suivre.",
    prompt: "En {target} corrige la branche négative et teste le zéro séparément.",
    task: "Dirige les valeurs négatives de [-2,0,7] vers A et les autres vers B. Renvoie les étiquettes",
  },
  tags: "Assembly if else CFG LLVM C++",
  related: ['branch-prediction', 'jump-table', 'control-flow-graph', 'basic-block', 'control-flow-structuring', 'short-circuit-evaluation', 'control-dependence'],
  demo: () => [-2, 0, 7].map(value => value < 0 ? 'A' : 'B'),
  expected: ['A', 'B', 'B'],
} satisfies WordDefinition
