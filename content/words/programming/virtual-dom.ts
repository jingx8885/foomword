import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 11,
  order: 50,
  en: {
    name: "Virtual DOM",
    meaning: "Compare lightweight descriptions of the old and new interface to decide which real DOM nodes to update.",
    prompt: "The {target} price ticker recreates the whole card on every update. Diff the old and new virtual nodes and patch only the changed text, preserving input focus.",
    task: "Compare text nodes [\"Tea\",\"3\",\"USD\"] and [\"Tea\",\"4\",\"USD\"] in place and return the zero-based indices that changed",
  },
  zh: {
    name: "虚拟 DOM",
    meaning: "比较新旧界面的轻量描述，找出需要更新的真实 DOM 节点。",
    prompt: "{target} 价格每跳一次整个卡片就重建。对比新旧虚拟节点，只更新变化的文本，输入框焦点别丢。",
    task: "逐项比较文本节点 [\"Tea\",\"3\",\"USD\"] 和 [\"Tea\",\"4\",\"USD\"]，返回发生变化的下标，从 0 开始",
  },
  ja: {
    name: "仮想DOM",
    meaning: "画面の新旧の軽量な表現を比べて、実際に更新する DOM ノードを選びます。",
    prompt: "{target} で仮想ノードを比較し、フォーカスを保って変わった価格だけ更新してください。",
    task: "テキストノード [\"Tea\",\"3\",\"USD\"] と [\"Tea\",\"4\",\"USD\"] を位置ごとに比べ、変化した添字を 0 起点で返す",
  },
  es: {
    name: "DOM virtual",
    meaning: "Compara representaciones ligeras de las interfaces anterior y nueva para decidir qué nodos del DOM actualizar.",
    prompt: "En {target} compara nodos virtuales y actualiza solo el precio sin perder el foco.",
    task: "Compara por posición los nodos de texto [\"Tea\",\"3\",\"USD\"] y [\"Tea\",\"4\",\"USD\"] y devuelve los índices modificados contando desde 0",
  },
  ko: {
    name: "가상 DOM",
    meaning: "이전 화면과 새 화면의 가벼운 표현을 비교해 실제로 갱신할 DOM 노드를 결정합니다.",
    prompt: "{target} 가상 노드를 비교해 바뀐 가격만 갱신하고 입력 포커스를 유지해 주세요.",
    task: "텍스트 노드 [\"Tea\",\"3\",\"USD\"]와 [\"Tea\",\"4\",\"USD\"]를 위치별로 비교해 바뀐 인덱스를 0부터 세어 반환해 줘",
  },
  fr: {
    name: "DOM virtuel",
    meaning: "Compare des descriptions légères des deux versions de l’interface pour choisir les nœuds du DOM à mettre à jour.",
    prompt: "En {target} compare les nœuds virtuels et actualise seulement le prix sans perdre le focus.",
    task: "Compare par position les nœuds de texte [\"Tea\",\"3\",\"USD\"] et [\"Tea\",\"4\",\"USD\"] et renvoie les indices modifiés à partir de 0",
  },
  tags: "React Vue JavaScript VDOM reconciliation diff render component frontend",
  related: ['state-management', 'observer-pattern', 'immutability'],
  demo: () => {
    const previous = ['Tea', '3', 'USD']
    const next = ['Tea', '4', 'USD']
    return next.flatMap((text, index) => text === previous[index] ? [] : [index])
  },
  expected: [1],
} satisfies WordDefinition
