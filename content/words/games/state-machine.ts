import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 2,
  order: 11,
  en: {
    name: "State Machine",
    meaning: "A character has a current state and rules for which events can change it.",
    prompt: "The {target} character can jump twice in midair. Allow jump only from idle and restore idle only on landing. Test repeated jump input.",
    task: "Start in idle and trace [jump,jump,land] after each event, allowing jumps only from idle and landing back in idle",
  },
  zh: {
    name: "状态机",
    meaning: "角色处于某个状态，规则决定哪些事件能让它切换状态。",
    prompt: "{target} 角色在空中还能再跳一次。只允许待机状态起跳，落地再恢复，连续按跳跃键也不能二段跳。",
    task: "从 idle 开始，仅 idle 可跳到 air，落地回 idle，返回 [jump,jump,land] 每次事件后的状态",
  },
  ja: {
    name: "ステートマシン",
    meaning: "キャラクターの現在の状態と、どのイベントで状態を変えられるかを定めます。",
    prompt: "{target} で待機時だけジャンプを許可し着地まで連打を無視してください。",
    task: "idle から開始し、idle のみ jump で air へ、land で idle に戻すとき、[jump,jump,land] の各直後の状態を返して",
  },
  es: {
    name: "Máquina de estados",
    meaning: "El personaje tiene un estado actual y reglas que indican qué eventos pueden cambiarlo.",
    prompt: "En {target} permite saltar solo en reposo y bloquea la repetición hasta tocar suelo.",
    task: "Empieza en idle. Solo jump desde idle pasa a air y land vuelve a idle. Devuelve el estado tras cada evento de [jump,jump,land]",
  },
  ko: {
    name: "상태 머신",
    meaning: "캐릭터의 현재 상태와 그 상태를 바꿀 수 있는 이벤트 규칙을 정의합니다.",
    prompt: "{target}에서 대기 상태에서만 점프하고 착지 전 연타는 무시해 주세요.",
    task: "idle에서 시작해 idle일 때만 jump로 air가 되고 land로 idle에 복귀할 때 [jump,jump,land] 직후의 상태를 각각 반환해 줘",
  },
  fr: {
    name: "Machine à états",
    meaning: "Le personnage a un état courant et des règles qui déterminent quels événements le modifient.",
    prompt: "En {target} n’autorise le saut qu’au repos et bloque les répétitions jusqu’à l’atterrissage.",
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
