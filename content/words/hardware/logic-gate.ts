import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 2,
  order: 17,
  en: {
    name: "Logic Gate",
    meaning: "A small circuit evaluates a Boolean operation on one or more input bits.",
    task: "Return NAND outputs for input pairs [00,01,10,11] as a bit string",
  },
  zh: {
    name: "逻辑门",
    meaning: "用电路对一位或多位输入执行布尔运算。",
    task: "输入依次为 [00,01,10,11]，以位串返回与非门输出",
  },
  ja: {
    name: "論理ゲート",
    meaning: "入力ビットに論理演算を行う小さな回路です。",
    task: "入力ペア [00,01,10,11] の NAND 出力をビット列で返して",
  },
  es: {
    name: "Puerta lógica",
    meaning: "Un circuito pequeño evalúa una operación booleana sobre uno o más bits.",
    task: "Devuelve las salidas NAND de [00,01,10,11] como cadena de bits",
  },
  ko: {
    name: "논리 게이트",
    meaning: "하나 이상의 입력 비트에 논리 연산을 수행하는 작은 회로입니다.",
    task: "입력 쌍 [00,01,10,11]의 NAND 출력을 비트 문자열로 반환해 줘",
  },
  fr: {
    name: "Porte logique",
    meaning: "Un petit circuit applique une opération booléenne à un ou plusieurs bits.",
    task: "Renvoie les sorties NAND pour [00,01,10,11] sous forme de chaîne de bits",
  },
  tags: "AND OR NOT NAND XOR truth table Boolean Verilog circuit",
  related: ['shift-register', 'multiplexer', 'd-flip-flop'],
  demo: () => ['00', '01', '10', '11'].map(pair => 1 - (Number(pair[0]) & Number(pair[1]))).join(''),
  expected: '1110',
} satisfies WordDefinition
