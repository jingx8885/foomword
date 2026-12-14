import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 7,
  order: 18,
  en: {
    name: "Multiplexer",
    meaning: "A select signal routes one of several inputs to a single output.",
    task: "Route inputs [0,1,1,0] through a 4-to-1 mux for binary select codes [01,11,10]. Return the output bits",
  },
  zh: {
    name: "多路选择器",
    meaning: "由选择信号决定将哪一路输入连接到输出。",
    task: "四选一选择器的输入为 [0,1,1,0]，选择码依次为 [01,11,10]，返回输出位数组",
  },
  ja: {
    name: "マルチプレクサ",
    meaning: "選択信号で複数の入力の一つを出力につなぎます。",
    task: "4 対 1 の入力 [0,1,1,0] と選択コード [01,11,10] から出力ビットの配列を返して",
  },
  es: {
    name: "Multiplexor",
    meaning: "Una señal selecciona cuál de varias entradas se conecta a la salida.",
    task: "En un multiplexor 4 a 1 con entradas [0,1,1,0] y selectores [01,11,10], devuelve la lista de bits de salida",
  },
  ko: {
    name: "멀티플렉서",
    meaning: "선택 신호에 따라 여러 입력 중 하나를 출력에 연결합니다.",
    task: "4대1 멀티플렉서 입력이 [0,1,1,0]이고 선택 코드가 [01,11,10]일 때 출력 비트 배열을 반환해 줘",
  },
  fr: {
    name: "Multiplexeur",
    meaning: "Un signal de sélection relie une entrée parmi plusieurs à la sortie.",
    task: "Pour un multiplexeur 4 vers 1 avec entrées [0,1,1,0] et sélections [01,11,10], renvoie le tableau des bits de sortie",
  },
  tags: "MUX digital logic SystemVerilog VHDL FPGA",
  related: ['shift-register', 'logic-gate', 'd-flip-flop'],
  demo: () => {
    const inputs = [0, 1, 1, 0]
    return ['01', '11', '10'].map(code => inputs[parseInt(code, 2)])
  },
  expected: [1, 0, 1],
} satisfies WordDefinition
