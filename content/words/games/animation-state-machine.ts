import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Animation State Machine",
    meaning: "Selects animation clips using states and transition rules.",
    prompt: "Fix the {target} animator so moving in midair never plays run. Prioritize the airborne state, then choose idle or run on landing.",
    task: "(speed, grounded) = [(0,1),(2,1),(2,0),(0,1)]",
  },
  zh: {
    name: "动画状态机",
    meaning: "根据当前状态和转换条件决定播放哪段动画。",
    prompt: "{target} 角色跳起来横向移动时还在播跑步。让腾空状态优先，落地后再按速度切待机或跑步。",
    task: "(speed, grounded) = [(0,1),(2,1),(2,0),(0,1)]",
  },
  ja: {
    name: "アニメーション状態機械",
    meaning: "状態と遷移条件で再生を切り替えます。",
    prompt: "{target} で空中を優先し着地後に静止か走行を選んでください。",
    task: "(speed, grounded) = [(0,1),(2,1),(2,0),(0,1)]",
  },
  es: {
    name: "Máquina de estados de animación",
    meaning: "Elige animaciones según estados y transiciones.",
    prompt: "En {target} prioriza el salto y elige reposo o carrera al aterrizar.",
    task: "(speed, grounded) = [(0,1),(2,1),(2,0),(0,1)]",
  },
  ko: {
    name: "애니메이션 상태 머신",
    meaning: "상태와 전환 조건으로 동작을 선택해요.",
    prompt: "{target}에서 공중 상태를 우선하고 착지 후 대기나 달리기로 전환해 주세요.",
    task: "(speed, grounded) = [(0,1),(2,1),(2,0),(0,1)]",
  },
  fr: {
    name: "Automate d’animation",
    meaning: "Sélectionne les animations selon les transitions.",
    prompt: "En {target} donne priorité au saut puis choisis repos ou course à l’atterrissage.",
    task: "(speed, grounded) = [(0,1),(2,1),(2,0),(0,1)]",
  },
  tags: "idle run jump animator 动画状态机",
  related: ['pathfinding', 'sprite-animation', 'keyframe'],
  demo: () => {
    return [[0,1],[2,1],[2,0],[0,1]].map(([speed,ground]) => !ground ? 'jump' : speed ? 'run' : 'idle')
  },
  expected: ['idle','run','jump','idle'],
} satisfies WordDefinition
