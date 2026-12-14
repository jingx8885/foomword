import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 7,
  order: 18,
  en: {
    name: "Multiplexer",
    meaning: "A select signal routes one of several inputs to a single output.",
    prompt: "The {target} channel picker swaps inputs two and three. Sweep all four selector values and log the corresponding source and output.",
    task: "Route inputs [0,1,1,0] through a 4-to-1 mux for binary select codes [01,11,10]. Return the output bits",
  },
  zh: {
    name: "多路选择器",
    meaning: "由选择信号决定将哪一路输入连接到输出。",
    prompt: "{target} 通道选择器把两路输入弄反了。遍历四个选择码，列出对应输入通道和输出值。",
    task: "四选一选择器的输入为 [0,1,1,0]，选择码依次为 [01,11,10]，返回输出位数组",
  },
  ja: {
    name: "マルチプレクサ",
    meaning: "選択信号で複数の入力の一つを出力につなぎます。",
    prompt: "{target} の選択コード 4 種を走査し入力番号と出力を表示してください。",
    task: "4 対 1 の入力 [0,1,1,0] と選択コード [01,11,10] から出力ビットの配列を返して",
  },
  es: {
    name: "Multiplexor",
    meaning: "Una señal selecciona cuál de varias entradas se conecta a la salida.",
    prompt: "En {target} recorre los cuatro selectores y registra origen y salida.",
    task: "En un multiplexor 4 a 1 con entradas [0,1,1,0] y selectores [01,11,10], devuelve la lista de bits de salida",
  },
  ko: {
    name: "멀티플렉서",
    meaning: "선택 신호에 따라 여러 입력 중 하나를 출력에 연결합니다.",
    prompt: "{target}에서 선택 코드 네 개의 입력 채널과 출력값을 기록해 주세요.",
    task: "4대1 멀티플렉서 입력이 [0,1,1,0]이고 선택 코드가 [01,11,10]일 때 출력 비트 배열을 반환해 줘",
  },
  fr: {
    name: "Multiplexeur",
    meaning: "Un signal de sélection relie une entrée parmi plusieurs à la sortie.",
    prompt: "En {target} parcours les quatre sélections et note l’entrée et la sortie.",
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
