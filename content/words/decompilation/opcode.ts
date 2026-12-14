import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 1,
  order: 4,
  en: {
    name: "Opcode",
    meaning: "The part of an instruction that tells the machine which operation to perform.",
    prompt: "In our {target} classroom byte format, the top nibble selects an arithmetic operation. Show it separately from the argument and label unknown operations.",
    task: "Return the upper four bits of the toy instruction 0xB7 as a decimal opcode",
  },
  zh: {
    name: "操作码",
    meaning: "指令中指定机器执行哪种操作的部分。",
    prompt: "{target} 课堂字节格式用高四位表示算术操作。把操作码和参数分栏显示，未定义的编号别硬猜。",
    task: "取教学指令 0xB7 的高四位，返回十进制操作码",
  },
  ja: {
    name: "オペコード",
    meaning: "命令のうち、実行する操作を指定する部分です。",
    prompt: "{target} の教材で上位 4 ビットの演算を引数から分け、未知も表示してください。",
    task: "教材用の命令 0xB7 の上位 4 ビットを十進数のオペコードとして返して",
  },
  es: {
    name: "Código de operación",
    meaning: "Es la parte de la instrucción que indica qué operación ejecutar.",
    prompt: "En {target} separa la operación didáctica de cuatro bits altos y marca las desconocidas.",
    task: "Devuelve en decimal el código de operación de los cuatro bits superiores de 0xB7",
  },
  ko: {
    name: "연산 코드",
    meaning: "명령어 중 수행할 연산을 지정하는 부분입니다.",
    prompt: "{target} 학습용 상위 4비트 연산을 인자와 분리해 미정의 값을 표시해 주세요.",
    task: "예제 명령어 0xB7의 상위 4비트를 10진 연산 코드로 반환해 줘",
  },
  fr: {
    name: "Code opération",
    meaning: "Cette partie de l’instruction désigne l’opération à effectuer.",
    prompt: "En {target} distingue les quatre bits hauts d’opération et marque les valeurs inconnues.",
    task: "Renvoie en décimal le code opération donné par les quatre bits de poids fort de 0xB7",
  },
  tags: "VM bitfield C Assembly Python",
  related: ['operand', 'bytecode', 'stack-machine'],
  demo: () => 0xb7 >> 4,
  expected: 11,
} satisfies WordDefinition
