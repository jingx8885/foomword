import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 5,
  order: 21,
  en: {
    name: "Liveness Analysis",
    meaning: "A value is live if a later instruction may read it before another write replaces it.",
    task: "Find variables live just before “total = price + tax” if only total and id are live afterward. Sort the names",
  },
  zh: {
    name: "活跃变量分析",
    meaning: "若一个值可能在下次被覆盖前被读取，它就是活跃的。",
    task: "执行“total = price + tax”后仅 total 和 id 活跃，求执行前的活跃变量并按名称排序",
  },
  ja: {
    name: "生存変数解析",
    meaning: "上書きの前に読み取られる可能性がある値は生きています。",
    task: "「total = price + tax」の直後に total と id だけが生きているとき、直前の生存変数名をソートして返して",
  },
  es: {
    name: "Análisis de variables vivas",
    meaning: "Un valor está vivo si puede leerse antes de que otra escritura lo sustituya.",
    task: "Si solo total e id están vivos tras «total = price + tax», ordena los nombres vivos justo antes",
  },
  ko: {
    name: "활성 변수 분석",
    meaning: "다음 쓰기로 덮이기 전에 읽힐 수 있는 값은 살아 있습니다.",
    task: "“total = price + tax” 직후 total과 id만 살아 있다면 직전의 활성 변수 이름을 정렬해 줘",
  },
  fr: {
    name: "Analyse des variables vivantes",
    meaning: "Une valeur est vivante si elle peut être lue avant d’être remplacée.",
    task: "Si seuls total et id sont vivants après « total = price + tax », trie les noms des variables vivantes juste avant",
  },
  tags: "data flow register allocation LLVM compiler C++",
  related: ['static-single-assignment', 'phi-node', 'def-use-chain', 'data-flow-analysis', 'abstract-interpretation'],
  demo: () => {
    const live = new Set(['total', 'id'])
    live.delete('total')
    for (const name of ['price', 'tax']) live.add(name)
    return [...live].sort()
  },
  expected: ['id', 'price', 'tax'],
} satisfies WordDefinition
