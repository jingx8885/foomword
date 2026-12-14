import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 2,
  order: 22,
  en: {
    name: "Behavior Tree",
    meaning: "Compose decisions from nodes. A selector tries its children until one succeeds or keeps running.",
    prompt: "Our {target} pet keeps wandering when exhausted. Put rest before eating and wandering in the selector and test conflicting needs.",
    task: "Run a selector with rest on energy <3, then eat if hungry, else roam. Return the action for energy 5 and hungry=true",
  },
  zh: {
    name: "行为树",
    meaning: "用节点组合决策。选择节点依次尝试子节点，直到某个成功或仍在执行。",
    prompt: "{target} 宠物累了还在乱逛。行为树里先判断休息，再吃饭，最后才闲逛，测一下又饿又累时选什么。",
    task: "选择节点按顺序判断：能量低于 3 则 rest，饥饿则 eat，否则 roam。返回能量 5 且饥饿时的动作",
  },
  ja: {
    name: "ビヘイビアツリー",
    meaning: "ノードを組み合わせて判断します。セレクターは子が成功か実行中になるまで順に試します。",
    prompt: "{target} のペットで休憩、食事、散歩の優先順を決め、空腹と疲労の同時発生を試してください。",
    task: "セレクターが体力 3 未満なら rest、次に空腹なら eat、他は roam を選ぶとき、体力 5 で空腹ならどの行動か返して",
  },
  es: {
    name: "Árbol de comportamiento",
    meaning: "Los nodos forman decisiones. Un selector prueba hijos en orden hasta que uno tiene éxito o sigue en ejecución.",
    prompt: "En {target} prioriza descanso, comida y paseo y prueba hambre y cansancio simultáneos.",
    task: "El selector elige rest con energía menor que 3, luego eat si hay hambre y, si no, roam. Devuelve la acción con energía 5 y hambre",
  },
  ko: {
    name: "행동 트리",
    meaning: "노드를 조합해 의사 결정을 합니다. 선택자는 자식이 성공하거나 실행 중일 때까지 순서대로 시도합니다.",
    prompt: "{target} 펫은 휴식, 식사, 산책 순으로 선택하고 피로와 배고픔이 겹칠 때 확인해 주세요.",
    task: "선택자가 에너지 3 미만이면 rest, 그다음 배고프면 eat, 아니면 roam을 고를 때 에너지 5이고 배고픈 경우의 행동을 반환해 줘",
  },
  fr: {
    name: "Arbre de comportement",
    meaning: "Les nœuds composent les décisions. Un sélecteur essaie ses enfants jusqu’au premier succès ou à une action en cours.",
    prompt: "En {target} donne priorité au repos puis au repas et à la promenade, même si plusieurs besoins coïncident.",
    task: "Le sélecteur choisit rest si l’énergie est sous 3, puis eat en cas de faim, sinon roam. Renvoie l’action avec une énergie de 5 et la faim active",
  },
  tags: "AI NPC selector Unreal Unity C++ C# decision",
  related: ['state-machine', 'entity-component-system'],
  demo: () => {
    const energy = 5
    const hungry = true
    const actions = [
      { name: 'rest', ready: energy < 3 },
      { name: 'eat', ready: hungry },
      { name: 'roam', ready: true },
    ]
    return actions.find(action => action.ready)?.name
  },
  expected: 'eat',
} satisfies WordDefinition
