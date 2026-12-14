import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 7,
  order: 20,
  en: {
    name: "Garbage Collection",
    meaning: "A tracing collector finds objects reachable from live roots and can reclaim the rest.",
    prompt: "Our {target} teaching collector misses unreachable cycles. Mark from roots, then report unmarked objects including self-references.",
    task: "Mark reachable objects from root 0 given 0→1, 1→2 and 3→3, then return unreachable IDs among [0,1,2,3]",
  },
  zh: {
    name: "垃圾回收",
    meaning: "追踪式回收器从活动根对象出发，标记可达对象，回收其余对象。",
    prompt: "{target} 教学垃圾回收器漏掉了不可达的环。从根开始标记，列出剩下的对象，自引用也要测。",
    task: "仅以 0 为根，引用为 0→1、1→2、3→3，标记可达对象，返回 [0,1,2,3] 中不可达的编号",
  },
  ja: {
    name: "ガベージコレクション",
    meaning: "ルートから到達可能なオブジェクトをたどり、それ以外を回収できます。",
    prompt: "{target} の教材で根から印を付け到達不能な自己参照も列挙してください。",
    task: "0→1、1→2、3→3 でルート 0 からたどり、[0,1,2,3] のうち到達できない ID を返して",
  },
  es: {
    name: "Recolección de basura",
    meaning: "El recolector rastrea los objetos alcanzables desde las raíces y puede liberar el resto.",
    prompt: "En {target} marca desde raíces e incluye ciclos inaccesibles en los objetos no marcados.",
    task: "Con 0→1, 1→2 y 3→3 marca los alcanzables desde la raíz 0 y devuelve los ID inalcanzables entre [0,1,2,3]",
  },
  ko: {
    name: "가비지 컬렉션",
    meaning: "루트에서 도달할 수 있는 객체를 추적하고 나머지는 회수할 수 있습니다.",
    prompt: "{target}에서 루트부터 표시하고 도달 불가 자기 참조도 찾아 주세요.",
    task: "0→1, 1→2, 3→3에서 루트 0부터 추적하고 [0,1,2,3] 중 도달할 수 없는 ID를 반환해 줘",
  },
  fr: {
    name: "Ramasse-miettes",
    meaning: "Le collecteur suit les objets accessibles depuis les racines et peut libérer les autres.",
    prompt: "En {target} marque depuis les racines et relève aussi les cycles inaccessibles.",
    task: "Avec 0→1, 1→2 et 3→3, marque les objets accessibles depuis la racine 0 et renvoie les identifiants inaccessibles parmi [0,1,2,3]",
  },
  tags: "GC Java Go JavaScript Python C# mark sweep runtime",
  related: ['reference-counting', 'ownership', 'borrowing', 'raii'],
  demo: () => {
    const links = [[1], [2], [], [3]]
    const marked = new Set([0])
    for (const node of marked) {
      for (const target of links[node]) marked.add(target)
    }
    return [0, 1, 2, 3].filter(node => !marked.has(node))
  },
  expected: [3],
} satisfies WordDefinition
