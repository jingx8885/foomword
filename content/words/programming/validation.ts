import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 1,
  order: 21,
  en: {
    name: "Validation",
    meaning: "Check that input satisfies explicit rules before accepting it.",
    task: "Keep only integer ratings between 1 and 5 inclusive from [0,2,3.5,5,6]",
  },
  zh: {
    name: "数据校验",
    meaning: "在接受输入之前检查它是否满足明确的规则。",
    task: "从 [0,2,3.5,5,6] 中保留 1 到 5 之间的整数评分，包含两端",
  },
  ja: {
    name: "入力検証",
    meaning: "入力が規則を満たすことを受け入れる前に確認します。",
    task: "[0,2,3.5,5,6] の評価から 1 以上 5 以下の整数だけを残す",
  },
  es: {
    name: "Validación de datos",
    meaning: "Comprueba que los datos cumplan reglas explícitas antes de aceptarlos.",
    task: "Conserva solo las puntuaciones enteras de 1 a 5 inclusive en [0,2,3.5,5,6]",
  },
  ko: {
    name: "데이터 검증",
    meaning: "입력을 받기 전에 정해진 규칙을 지키는지 확인합니다.",
    task: "[0,2,3.5,5,6]에서 1 이상 5 이하의 정수 평점만 남겨 줘",
  },
  fr: {
    name: "Validation des données",
    meaning: "Vérifie que les données suivent des règles précises avant de les accepter.",
    task: "Ne garde dans [0,2,3.5,5,6] que les notes entières de 1 à 5 inclus",
  },
  tags: "TypeScript JavaScript Python schema Zod Pydantic form input",
  related: ['api', 'middleware', 'serialization', 'regular-expression', 'vacuously-true', 'unit-test'],
  demo: () => [0, 2, 3.5, 5, 6].filter(rating => Number.isInteger(rating) && rating >= 1 && rating <= 5),
  expected: [2, 5],
} satisfies WordDefinition
