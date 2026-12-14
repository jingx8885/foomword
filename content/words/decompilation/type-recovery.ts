import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 8,
  order: 28,
  en: {
    name: "Type Recovery",
    meaning: "Infer a likely data type from clues such as width and the operations applied to a value.",
    task: "Filter [i8,u8,i16,u16] for a 16-bit value used by signed division. Use i for signed and u for unsigned",
  },
  zh: {
    name: "类型恢复",
    meaning: "从位宽及应用于值的操作等线索推测可能的数据类型。",
    task: "从 [i8,u8,i16,u16] 筛选参与有符号除法的 16 位类型，i 表示有符号，u 表示无符号",
  },
  ja: {
    name: "型の復元",
    meaning: "ビット幅や値に対する操作を手掛かりにデータ型を推定します。",
    task: "i は符号付き、u は符号なしとして [i8,u8,i16,u16] から符号付き除算の 16 ビット型を選んで",
  },
  es: {
    name: "Recuperación de tipos",
    meaning: "Infiere un tipo probable a partir del ancho y de las operaciones aplicadas al valor.",
    task: "Filtra [i8,u8,i16,u16] para división con signo de 16 bits. Usa i con signo y u sin signo",
  },
  ko: {
    name: "타입 복원",
    meaning: "비트 폭과 값에 적용된 연산을 단서로 타입을 추정합니다.",
    task: "i는 부호 있음, u는 부호 없음일 때 [i8,u8,i16,u16]에서 16비트 부호 있는 나눗셈에 맞는 타입을 골라 줘",
  },
  fr: {
    name: "Reconstruction des types",
    meaning: "La largeur et les opérations appliquées à une valeur permettent d’en déduire le type probable.",
    task: "Filtre [i8,u8,i16,u16] pour une division signée sur 16 bits. i indique un type signé et u un type non signé",
  },
  tags: "inference type analysis Rust C C++ IR",
  related: ['function-signature', 'structure-recovery', 'array-stride', 'enum-recovery'],
  demo: () => ['i8', 'u8', 'i16', 'u16'].filter(type => type.startsWith('i') && Number(type.slice(1)) === 16),
  expected: ['i16'],
} satisfies WordDefinition
