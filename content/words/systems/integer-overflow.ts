import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 3,
  order: 9,
  en: {
    name: "Integer Overflow",
    meaning: "A result exceeds the range of its integer type. A wrapping unsigned type keeps only the low bits.",
    task: "Add 10 to 250 in a wrapping unsigned 8-bit counter and return the stored value",
  },
  zh: {
    name: "整数溢出",
    meaning: "计算结果超出整数类型的范围。采用回绕规则的无符号类型只保留低位。",
    task: "将按 8 位无符号整数回绕的计数器从 250 加 10，返回存储的值",
  },
  ja: {
    name: "整数オーバーフロー",
    meaning: "計算結果が整数型の範囲を超えます。符号なしの折り返し演算では下位ビットが残ります。",
    task: "折り返す符号なし 8 ビットカウンターで 250 に 10 を足して保存値を返して",
  },
  es: {
    name: "Desbordamiento de enteros",
    meaning: "El resultado supera el rango del entero. El desbordamiento modular sin signo conserva los bits bajos.",
    task: "Suma 10 a 250 en un contador modular sin signo de 8 bits y devuelve el valor guardado",
  },
  ko: {
    name: "정수 오버플로",
    meaning: "결과가 정수형 범위를 벗어납니다. 순환하는 부호 없는 정수는 하위 비트만 남깁니다.",
    task: "순환하는 부호 없는 8비트 카운터에서 250에 10을 더한 뒤 저장값을 반환해 줘",
  },
  fr: {
    name: "Dépassement d’entier",
    meaning: "Le résultat dépasse la plage du type entier. Un entier non signé à rebouclage conserve les bits faibles.",
    task: "Ajoute 10 à 250 dans un compteur cyclique non signé de 8 bits et renvoie la valeur stockée",
  },
  tags: "C C++ Rust JavaScript uint8 wraparound arithmetic",
  related: ['endianness', 'bit-mask', 'twos-complement', 'fixed-point-arithmetic'],
  demo: () => {
    const counter = new Uint8Array([250])
    counter[0] += 10
    return counter[0]
  },
  expected: 4,
} satisfies WordDefinition
