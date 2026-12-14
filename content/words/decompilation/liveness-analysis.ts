import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 5,
  order: 21,
  en: {
    name: "Liveness Analysis",
    meaning: "A value is live if a later instruction may read it before another write replaces it.",
    prompt: "Highlight only values needed before the {target} total calculation. Remove a value from the live set if it is overwritten before any read.",
    task: "Find variables live just before “total = price + tax” if only total and id are live afterward. Sort the names",
  },
  zh: {
    name: "活跃变量分析",
    meaning: "若一个值可能在下次被覆盖前被读取，它就是活跃的。",
    prompt: "{target} 计算总价前只高亮后面还要用的值。某个值在读取前已被覆盖，就不要保留在活跃集合。",
    task: "执行“total = price + tax”后仅 total 和 id 活跃，求执行前的活跃变量并按名称排序",
  },
  ja: {
    name: "生存変数解析",
    meaning: "上書きの前に読み取られる可能性がある値は生きています。",
    prompt: "{target} の合計前に必要な値だけ示し、読取前に上書きされる値は外してください。",
    task: "「total = price + tax」の直後に total と id だけが生きているとき、直前の生存変数名をソートして返して",
  },
  es: {
    name: "Análisis de variables vivas",
    meaning: "Un valor está vivo si puede leerse antes de que otra escritura lo sustituya.",
    prompt: "En {target} resalta valores necesarios para el total y omite los sobrescritos antes de leer.",
    task: "Si solo total e id están vivos tras «total = price + tax», ordena los nombres vivos justo antes",
  },
  ko: {
    name: "활성 변수 분석",
    meaning: "다음 쓰기로 덮이기 전에 읽힐 수 있는 값은 살아 있습니다.",
    prompt: "{target} 합계 계산 전 사용될 값만 표시하고 읽기 전 덮이는 값은 제외해 주세요.",
    task: "“total = price + tax” 직후 total과 id만 살아 있다면 직전의 활성 변수 이름을 정렬해 줘",
  },
  fr: {
    name: "Analyse des variables vivantes",
    meaning: "Une valeur est vivante si elle peut être lue avant d’être remplacée.",
    prompt: "En {target} souligne les valeurs utiles au total et écarte celles réécrites avant lecture.",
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
