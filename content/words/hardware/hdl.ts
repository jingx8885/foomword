import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 11,
  order: 30,
  en: {
    name: "HDL",
    meaning: "Describe circuit structure and behavior in a language such as Verilog or VHDL.",
    prompt: "Generate the Verilog assignment from the {target} logic editor. Preserve port names and verify the emitted expression against all input pairs.",
    task: "Generate one Verilog continuous assignment for output lit as the bitwise AND of enable and ready",
  },
  zh: {
    name: "硬件描述语言",
    meaning: "用 Verilog、VHDL 等语言描述电路的结构与行为。",
    prompt: "用 {target} 给逻辑编辑器导出 Verilog 赋值语句。端口名保持原样，用全部输入组合检查表达式。",
    task: "生成一条 Verilog 连续赋值语句，将 enable 和 ready 按位与的结果连接到输出 lit",
  },
  ja: {
    name: "ハードウェア記述言語",
    meaning: "Verilog や VHDL などで回路の構造と動作を記述します。",
    prompt: "{target} でポート名を保って Verilog を出力し全入力で検証してください。",
    task: "enable と ready のビット AND を出力 lit に接続する Verilog の連続代入文を一つ作って",
  },
  es: {
    name: "Lenguaje de descripción de hardware",
    meaning: "Describe la estructura y el comportamiento de un circuito en Verilog, VHDL u otro lenguaje similar.",
    prompt: "Exporta Verilog desde {target} conservando puertos y prueba todas las entradas.",
    task: "Genera una asignación continua en Verilog para que lit sea el AND bit a bit de enable y ready",
  },
  ko: {
    name: "하드웨어 기술 언어",
    meaning: "Verilog나 VHDL 등으로 회로 구조와 동작을 기술합니다.",
    prompt: "{target}에서 포트 이름을 유지해 Verilog를 내보내고 모든 입력을 검사해 주세요.",
    task: "enable과 ready의 비트 AND를 출력 lit에 연결하는 Verilog 연속 할당문 하나를 생성해 줘",
  },
  fr: {
    name: "Langage de description matérielle",
    meaning: "Un langage comme Verilog ou VHDL décrit la structure et le comportement d’un circuit.",
    prompt: "Exporte le Verilog en {target} en gardant les ports et teste toutes les entrées.",
    task: "Génère une affectation continue Verilog reliant lit au ET bit à bit de enable et ready",
  },
  tags: "hardware description language Verilog VHDL SystemVerilog FPGA RTL",
  related: ['finite-state-machine', 'rtl', 'fpga'],
  demo: () => {
    const inputs = ['enable', 'ready']
    return `assign lit = ${inputs.join(' & ')};`
  },
  expected: 'assign lit = enable & ready;',
} satisfies WordDefinition
