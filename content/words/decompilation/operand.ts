import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 2,
  order: 5,
  en: {
    name: "Operand",
    meaning: "An instruction acts on operands such as values or register names.",
    prompt: "The {target} instruction worksheet treats the comma as an operand. Parse the two arguments to ADD and preserve their source order.",
    task: "Extract the two operands from “ADD R2, 7” as strings without spaces",
  },
  zh: {
    name: "操作数",
    meaning: "指令所操作的对象，例如数值或寄存器名。",
    prompt: "{target} 教学指令练习把逗号也认成了操作数。拆出 ADD 的两个参数，按书写顺序显示。",
    task: "从“ADD R2, 7”中提取两个操作数，返回不带空格的字符串数组",
  },
  ja: {
    name: "オペランド",
    meaning: "命令の処理対象となる値やレジスタ名などです。",
    prompt: "{target} の ADD の引数からコンマを除き元の順を保ってください。",
    task: "「ADD R2, 7」の二つのオペランドを空白のない文字列の配列で返して",
  },
  es: {
    name: "Operando",
    meaning: "Es el valor o registro sobre el que actúa una instrucción.",
    prompt: "En {target} extrae ambos operandos de ADD en orden sin incluir la coma.",
    task: "Extrae los dos operandos de «ADD R2, 7» como cadenas sin espacios",
  },
  ko: {
    name: "피연산자",
    meaning: "명령어가 처리하는 값이나 레지스터 이름입니다.",
    prompt: "{target} ADD 피연산자에서 쉼표를 빼고 순서를 유지해 주세요.",
    task: "“ADD R2, 7”에서 두 피연산자를 공백 없는 문자열 배열로 추출해 줘",
  },
  fr: {
    name: "Opérande",
    meaning: "Une instruction agit sur des opérandes tels que des valeurs ou des noms de registres.",
    prompt: "En {target} extrais les deux opérandes de ADD dans l’ordre sans la virgule.",
    task: "Extrais les deux opérandes de « ADD R2, 7 » sous forme de chaînes sans espaces",
  },
  tags: "Assembly register immediate C++ parser",
  related: ['opcode', 'bytecode', 'stack-machine'],
  demo: () => 'ADD R2, 7'.slice(4).split(',').map(part => part.trim()),
  expected: ['R2', '7'],
} satisfies WordDefinition
