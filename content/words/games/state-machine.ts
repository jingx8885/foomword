import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 2,
  order: 11,
  en: {
    name: "State Machine",
    meaning: "A character has a current state and rules for which events can change it.",
    task: "Start in idle and trace [jump,jump,land] after each event, allowing jumps only from idle and landing back in idle",
  },
  zh: {
    name: "状态机",
    meaning: "角色处于某个状态，规则决定哪些事件能让它切换状态。",
    task: "从 idle 开始，仅 idle 可跳到 air，落地回 idle，返回 [jump,jump,land] 每次事件后的状态",
  },
  ja: {
    name: "ステートマシン",
    meaning: "キャラクターの現在の状態と、どのイベントで状態を変えられるかを定めます。",
    task: "idle から開始し、idle のみ jump で air へ、land で idle に戻すとき、[jump,jump,land] の各直後の状態を返して",
  },
  es: {
    name: "Máquina de estados",
    meaning: "El personaje tiene un estado actual y reglas que indican qué eventos pueden cambiarlo.",
    task: "Empieza en idle. Solo jump desde idle pasa a air y land vuelve a idle. Devuelve el estado tras cada evento de [jump,jump,land]",
  },
  ko: {
    name: "상태 머신",
    meaning: "캐릭터의 현재 상태와 그 상태를 바꿀 수 있는 이벤트 규칙을 정의합니다.",
    task: "idle에서 시작해 idle일 때만 jump로 air가 되고 land로 idle에 복귀할 때 [jump,jump,land] 직후의 상태를 각각 반환해 줘",
  },
  fr: {
    name: "Machine à états",
    meaning: "Le personnage a un état courant et des règles qui déterminent quels événements le modifient.",
    task: "Pars de idle. Seul jump depuis idle mène à air et land ramène à idle. Renvoie chaque état après les événements [jump,jump,land]",
  },
  tags: "FSM finite state machine Godot C# Unity GDScript animation",
  related: ['behavior-tree', 'entity-component-system'],
  demo: () => {
    let state = 'idle'
    return ['jump', 'jump', 'land'].map(event => {
      if (event === 'jump' && state === 'idle') state = 'air'
      if (event === 'land' && state === 'air') state = 'idle'
      return state
    })
  },
  expected: ['air', 'air', 'idle'],
} satisfies WordDefinition
