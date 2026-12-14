import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Data Type",
    meaning: "Defines what values a field can represent and what operations are valid.",
    prompt: "Our {target} sample encoder wraps 256 to zero. Check the unsigned 8-bit range before conversion and report the first invalid value.",
    task: "uint8 · [−1,0,255,256] → valid?",
  },
  zh: {
    name: "数据类型",
    meaning: "规定一个值可以表示的范围和允许的操作。",
    prompt: "{target} 采样编码器把 256 写成了 0。转成无符号 8 位数之前校验范围，报出第一个不合法的值。",
    task: "uint8 · [−1,0,255,256] → valid?",
  },
  ja: {
    name: "データ型",
    meaning: "表現できる値と操作を定めます。",
    prompt: "{target} の 8 ビット符号なし変換前に範囲を調べ、最初の不正値を示してください。",
    task: "uint8 · [−1,0,255,256] → valid?",
  },
  es: {
    name: "Tipo de dato",
    meaning: "Define valores y operaciones válidos.",
    prompt: "Valida el rango uint8 en {target} antes de convertir y señala el primer valor incorrecto.",
    task: "uint8 · [−1,0,255,256] → valid?",
  },
  ko: {
    name: "자료형",
    meaning: "표현 가능한 값과 연산을 정해요.",
    prompt: "{target}에서 uint8 변환 전 범위를 검사하고 첫 잘못된 값을 알려 주세요.",
    task: "uint8 · [−1,0,255,256] → valid?",
  },
  fr: {
    name: "Type de données",
    meaning: "Définit les valeurs et opérations valides.",
    prompt: "En {target} vérifie la plage uint8 avant conversion et indique la première valeur invalide.",
    task: "uint8 · [−1,0,255,256] → valid?",
  },
  tags: "c rust signed integer uint8 类型",
  related: ['byte', 'struct', 'pointer'],
  demo: () => {
    return [-1,0,255,256].map(value => Number.isInteger(value) && value>=0 && value<=255)
  },
  expected: [false,true,true,false],
} satisfies WordDefinition
