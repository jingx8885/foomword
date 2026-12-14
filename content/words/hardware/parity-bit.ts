import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 6,
  order: 42,
  en: {
    name: "Parity Bit",
    meaning: "An extra bit makes the total count of ones even or odd so a receiver can detect a single flipped bit.",
    prompt: "Append even parity to the {target} serial trace. Verify that flipping a single bit makes the frame fail the parity check.",
    task: "Return the even-parity bit for each data word in [1011,1100,0000] as an array of numbers",
  },
  zh: {
    name: "奇偶校验位",
    meaning: "额外增加一位，让 1 的总数满足规定的奇偶性，使接收端能发现单比特翻转。",
    prompt: "{target} 串行数据记录补偶校验位。翻转任意一位再检查，确认能发现这个单比特错误。",
    task: "分别计算数据字 [1011,1100,0000] 需要附加的偶校验位，返回数字数组",
  },
  ja: {
    name: "パリティビット",
    meaning: "1 の総数を偶数か奇数にそろえる追加ビットで、1 ビットの反転を検出できます。",
    prompt: "{target} で偶数パリティを付け 1 ビット反転を検出してください。",
    task: "[1011,1100,0000] の各データに必要な偶数パリティビットを数値の配列で返して",
  },
  es: {
    name: "Bit de paridad",
    meaning: "Un bit adicional fija la paridad del número de unos para detectar una inversión de un bit.",
    prompt: "En {target} añade paridad par y detecta un cambio de un bit.",
    task: "Devuelve en una lista numérica el bit de paridad par para cada palabra de [1011,1100,0000]",
  },
  ko: {
    name: "패리티 비트",
    meaning: "1의 총수를 짝수나 홀수로 맞춰 한 비트 반전을 감지할 수 있도록 추가하는 비트입니다.",
    prompt: "{target}에서 짝수 패리티를 붙이고 단일 비트 변경을 검출해 주세요.",
    task: "[1011,1100,0000]에 각각 붙일 짝수 패리티 비트를 숫자 배열로 반환해 줘",
  },
  fr: {
    name: "Bit de parité",
    meaning: "Ce bit rend le nombre de uns pair ou impair et permet de détecter l’inversion d’un bit.",
    prompt: "En {target} ajoute une parité paire et vérifie la détection d’un bit inversé.",
    task: "Renvoie dans un tableau numérique le bit de parité paire de chaque mot de [1011,1100,0000]",
  },
  tags: "UART serial XOR error detection Verilog C",
  related: ['baud-rate', 'manchester-encoding', 'uart'],
  demo: () => ['1011', '1100', '0000'].map(bits => [...bits].reduce((parity, bit) => parity ^ Number(bit), 0)),
  expected: [1, 0, 0],
} satisfies WordDefinition
