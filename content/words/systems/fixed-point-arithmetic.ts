import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 6,
  order: 10,
  en: {
    name: "Fixed-Point Arithmetic",
    meaning: "Store fractional values as integers with a shared scale and adjust the scale after multiplication.",
    prompt: "Replace float math in the {target} meter with hundredths stored as integers. Rescale after multiplication and define the rounding rule.",
    task: "Multiply 1.50 by 2.50 using integers scaled by 100 and return the result as a scaled integer",
  },
  zh: {
    name: "定点运算",
    meaning: "用相同的缩放倍数把小数存成整数，乘法后还原到原来的尺度。",
    prompt: "{target} 计量模块改成整数存百分之一单位。乘法后把缩放倍数还原，明确小数怎么舍入。",
    task: "用放大 100 倍的整数计算 1.50 乘 2.50，结果也用放大 100 倍的整数表示",
  },
  ja: {
    name: "固定小数点演算",
    meaning: "小数を共通倍率の整数で保存し、乗算後に倍率を調整します。",
    prompt: "{target} で百分の一単位の整数を使い、乗算後に倍率を戻して丸めを決めてください。",
    task: "倍率 100 の整数で 1.50 と 2.50 を掛け、同じ倍率の整数で返して",
  },
  es: {
    name: "Aritmética de punto fijo",
    meaning: "Guarda fracciones como enteros con una escala común y reajusta la escala al multiplicar.",
    prompt: "Usa centésimas enteras en {target}, reajusta la escala al multiplicar y define el redondeo.",
    task: "Multiplica 1.50 por 2.50 con enteros a escala 100 y devuelve el entero a esa misma escala",
  },
  ko: {
    name: "고정소수점 연산",
    meaning: "소수를 공통 배율의 정수로 저장하고 곱셈 후 배율을 조정합니다.",
    prompt: "{target}에서 백분의 일 단위 정수를 쓰고 곱셈 후 배율과 반올림을 처리해 주세요.",
    task: "100배 정수로 1.50과 2.50을 곱하고 같은 배율의 정수로 반환해 줘",
  },
  fr: {
    name: "Calcul en virgule fixe",
    meaning: "On stocke les fractions comme entiers à échelle commune et on réajuste l’échelle après multiplication.",
    prompt: "Utilise des centièmes entiers en {target}, rétablis l’échelle après produit et définis l’arrondi.",
    task: "Multiplie 1.50 par 2.50 en entiers à l’échelle 100 et renvoie le résultat entier à la même échelle",
  },
  tags: "C C++ Rust embedded DSP precision integer",
  related: ['endianness', 'bit-mask', 'twos-complement', 'integer-overflow'],
  demo: () => {
    const scale = 100
    const left = 150
    const right = 250
    return Math.round(left * right / scale)
  },
  expected: 375,
} satisfies WordDefinition
