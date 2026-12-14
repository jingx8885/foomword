import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 3,
  order: 19,
  en: {
    name: "Phi Node",
    meaning: "At a merge in SSA, a phi node picks a value based on the incoming path.",
    prompt: "At the {target} worksheet’s branch merge show which incoming value the phi node chooses. Test both predecessors and preserve branch labels.",
    task: "Evaluate φ(left:4,right:9) for arrivals [right,left,right]",
  },
  zh: {
    name: "Φ 节点",
    meaning: "在 SSA 的路径汇合处，Φ 节点根据来路选取相应的值。",
    prompt: "{target} 练习页两条路径汇合时，显示 φ 节点按哪条来路选值。左右路径都测，保留分支名。",
    task: "按 [right,left,right] 的来路顺序计算 φ(left:4,right:9)",
  },
  ja: {
    name: "φ ノード",
    meaning: "SSA の合流点でどの経路から来たかに応じて値を選びます。",
    prompt: "{target} の合流点で φ が選ぶ値を左右の経路別に表示してください。",
    task: "到着順 [right,left,right] について φ(left:4,right:9) の値を求めて",
  },
  es: {
    name: "Nodo φ",
    meaning: "En una unión de SSA, el nodo φ elige un valor según el camino de llegada.",
    prompt: "En {target} muestra qué valor elige phi para cada rama entrante.",
    task: "Evalúa φ(left:4,right:9) para las llegadas [right,left,right]",
  },
  ko: {
    name: "파이 노드",
    meaning: "SSA 합류 지점에서 들어온 경로에 따라 값을 선택합니다.",
    prompt: "{target} 합류점에서 φ가 선택한 값을 양쪽 경로별로 보여 주세요.",
    task: "[right,left,right] 순서로 도착할 때 φ(left:4,right:9)를 계산해 줘",
  },
  fr: {
    name: "Nœud φ",
    meaning: "À une jonction SSA, le nœud φ choisit une valeur selon le chemin d’arrivée.",
    prompt: "En {target} montre la valeur choisie par phi pour chaque branche entrante.",
    task: "Évalue φ(left:4,right:9) pour les arrivées [right,left,right]",
  },
  tags: "φ phi SSA LLVM IR compiler C++",
  related: ['static-single-assignment', 'def-use-chain', 'liveness-analysis'],
  demo: () => {
    const inputs = new Map([['left', 4], ['right', 9]])
    return ['right', 'left', 'right'].map(path => inputs.get(path))
  },
  expected: [9, 4, 9],
} satisfies WordDefinition
