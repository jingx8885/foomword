import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 13,
  order: 29,
  en: {
    name: "FPGA",
    meaning: "A reconfigurable chip connects programmable logic blocks to implement digital circuits.",
    prompt: "Check our {target} FPGA teaching LUT across all input combinations. Confirm bit ordering against the expected XOR table.",
    task: "A toy FPGA lookup table contains [0,1,1,0]. Return its outputs for binary addresses [10,11,01] as an array",
  },
  zh: {
    name: "现场可编程门阵列",
    meaning: "在可重配置芯片上连接可编程逻辑块，实现数字电路。",
    prompt: "用 {target} 遍历 FPGA 教学查找表的全部输入，按异或真值表核对地址位顺序和输出。",
    task: "教学 FPGA 查找表为 [0,1,1,0]，返回二进制地址 [10,11,01] 对应的输出数组",
  },
  ja: {
    name: "FPGA",
    meaning: "再構成できるチップ上で論理ブロックをつなぎデジタル回路を作ります。",
    prompt: "{target} で FPGA の全 LUT 入力を XOR の表と照合してください。",
    task: "教材用 FPGA の参照表 [0,1,1,0] からアドレス [10,11,01] の出力を配列で返して",
  },
  es: {
    name: "Matriz de puertas programable en campo",
    meaning: "Un chip reconfigurable conecta bloques lógicos programables para implementar circuitos digitales.",
    prompt: "En {target} compara todas las entradas de la LUT FPGA con la tabla XOR.",
    task: "En una FPGA de ejemplo con tabla [0,1,1,0], devuelve las salidas para direcciones binarias [10,11,01] como lista",
  },
  ko: {
    name: "필드 프로그래머블 게이트 어레이",
    meaning: "재구성 가능한 칩에서 프로그래머블 논리 블록을 연결해 디지털 회로를 만듭니다.",
    prompt: "{target}로 FPGA LUT 전체 입력과 XOR 표를 대조해 주세요.",
    task: "예제 FPGA의 룩업 테이블 [0,1,1,0]에서 이진 주소 [10,11,01]에 해당하는 출력 배열을 반환해 줘",
  },
  fr: {
    name: "Réseau logique programmable",
    meaning: "Une puce reconfigurable relie des blocs logiques programmables pour réaliser des circuits numériques.",
    prompt: "En {target} compare toutes les entrées de la LUT FPGA à la table XOR.",
    task: "Sur un FPGA fictif avec table [0,1,1,0], renvoie les sorties pour les adresses binaires [10,11,01] dans un tableau",
  },
  tags: "LUT Verilog VHDL SystemVerilog logic synthesis programmable gate array",
  related: ['finite-state-machine', 'rtl', 'hdl'],
  demo: () => {
    const lookup = [0, 1, 1, 0]
    return ['10', '11', '01'].map(address => lookup[parseInt(address, 2)])
  },
  expected: [1, 0, 1],
} satisfies WordDefinition
