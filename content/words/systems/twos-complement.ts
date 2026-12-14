import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 4,
  order: 8,
  en: {
    name: "Two’s Complement",
    meaning: "Represent a negative integer by inverting the bits of its positive magnitude and adding one at a fixed width.",
    prompt: "The {target} temperature log displays negative readings as large positives. Decode signed 8-bit two’s complement and test −128, −5 and 127.",
    task: "Convert −5 to an 8-bit two’s complement binary string",
  },
  zh: {
    name: "二进制补码",
    meaning: "在固定位宽下，把正数逐位取反再加一，就得到对应负数的补码。",
    prompt: "{target} 温度记录把负数显示成了很大的正数。按 8 位补码解释，核对 −128、−5 和 127。",
    task: "将 −5 转为 8 位二进制补码字符串",
  },
  ja: {
    name: "2の補数",
    meaning: "固定幅で絶対値のビットを反転し、1 を足して負数を表します。",
    prompt: "{target} で温度を 8 ビットの 2 の補数で読み、−128、−5、127 を試してください。",
    task: "−5 を 8 ビットの 2 の補数で表した二進文字列にして",
  },
  es: {
    name: "Complemento a dos",
    meaning: "Representa un negativo invirtiendo los bits de su magnitud y sumando uno con anchura fija.",
    prompt: "Interpreta en {target} temperaturas en complemento a dos de 8 bits y prueba −128, −5 y 127.",
    task: "Convierte −5 en una cadena binaria de 8 bits en complemento a dos",
  },
  ko: {
    name: "2의 보수",
    meaning: "고정 비트 폭에서 절댓값의 비트를 뒤집고 1을 더해 음수를 나타냅니다.",
    prompt: "{target} 온도를 8비트 2의 보수로 해석해 −128, −5, 127을 검사해 주세요.",
    task: "−5를 8비트 2의 보수 이진 문자열로 변환해 줘",
  },
  fr: {
    name: "Complément à deux",
    meaning: "Pour représenter un négatif à largeur fixe, on inverse les bits de sa valeur absolue et on ajoute un.",
    prompt: "Décode en {target} les températures en complément à deux sur 8 bits et teste −128, −5 et 127.",
    task: "Convertis −5 en chaîne binaire de 8 bits en complément à deux",
  },
  tags: "C C++ Rust signed binary representation Assembly",
  related: ['endianness', 'bit-mask', 'integer-overflow', 'fixed-point-arithmetic'],
  demo: () => {
    const bits = (~5 + 1) & 0xff
    return bits.toString(2).padStart(8, '0')
  },
  expected: '11111011',
} satisfies WordDefinition
