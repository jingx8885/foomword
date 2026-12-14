import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 1,
  order: 22,
  en: {
    name: "Finite State Machine",
    meaning: "The current state and input determine the next state in a finite set.",
    prompt: "Our {target} lamp toggles unpredictably. Define OFF and ON transitions explicitly and test that idle inputs preserve state.",
    task: "From OFF, toggle between OFF and ON on input 1 and hold on 0. Return each state for 1011",
  },
  zh: {
    name: "有限状态机",
    meaning: "根据当前状态和输入，从有限状态集合中确定下一状态。",
    prompt: "{target} 台灯开关切换不稳定。写清 OFF 和 ON 的转移表，没收到切换输入时保持原状态。",
    task: "从 OFF 开始，输入 1 切换 OFF 和 ON，输入 0 保持，返回输入 1011 后逐拍状态",
  },
  ja: {
    name: "有限状態機械",
    meaning: "現在の状態と入力から、有限個の状態のうち次の状態を決めます。",
    prompt: "{target} の照明を ON/OFF 遷移表にし入力なしなら状態を保ってください。",
    task: "OFF から始め、1 で OFF と ON を切り替え、0 で維持して 1011 の各状態を返して",
  },
  es: {
    name: "Máquina de estados finitos",
    meaning: "El estado actual y la entrada determinan el siguiente estado dentro de un conjunto finito.",
    prompt: "En {target} define transiciones ON y OFF y mantén el estado en reposo.",
    task: "Desde OFF alterna entre OFF y ON con 1 y conserva el estado con 0. Devuelve cada estado para 1011",
  },
  ko: {
    name: "유한 상태 기계",
    meaning: "현재 상태와 입력으로 유한한 상태 집합에서 다음 상태를 결정합니다.",
    prompt: "{target} 조명의 ON/OFF 전이표를 만들고 입력 없을 때 상태를 유지해 주세요.",
    task: "OFF로 시작해 1이면 OFF와 ON을 전환하고 0이면 유지할 때 1011의 각 상태를 반환해 줘",
  },
  fr: {
    name: "Machine à états finis",
    meaning: "L’état courant et l’entrée déterminent le prochain état dans un ensemble fini.",
    prompt: "En {target} définis les transitions de la lampe et conserve l’état sans commande.",
    task: "Pars de OFF, alterne entre OFF et ON sur 1 et conserve l’état sur 0. Renvoie chaque état pour 1011",
  },
  tags: "FSM Moore Mealy FPGA Verilog VHDL C",
  related: ['rtl', 'fpga', 'hdl'],
  demo: () => {
    let state = 'OFF'
    return [...'1011'].map(bit => {
      if (bit === '1') state = state === 'OFF' ? 'ON' : 'OFF'
      return state
    })
  },
  expected: ['ON', 'ON', 'OFF', 'ON'],
} satisfies WordDefinition
