import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 1,
  order: 21,
  en: {
    name: "Validation",
    meaning: "Check that input satisfies explicit rules before accepting it.",
    prompt: "Validate ratings in the {target} API as integers from 1 to 5 inclusive. Reject fractions and out-of-range values with a field-level error.",
    task: "Keep only integer ratings between 1 and 5 inclusive from [0,2,3.5,5,6]",
  },
  zh: {
    name: "数据校验",
    meaning: "在接受输入之前检查它是否满足明确的规则。",
    prompt: "给 {target} 评分接口加校验。只收 1 到 5 的整数，两端都有效，小数和越界值要指出具体字段。",
    task: "从 [0,2,3.5,5,6] 中保留 1 到 5 之间的整数评分，包含两端",
  },
  ja: {
    name: "入力検証",
    meaning: "入力が規則を満たすことを受け入れる前に確認します。",
    prompt: "{target} の評価 API は 1～5 の整数のみ許可し、小数は項目エラーにしてください。",
    task: "[0,2,3.5,5,6] の評価から 1 以上 5 以下の整数だけを残す",
  },
  es: {
    name: "Validación de datos",
    meaning: "Comprueba que los datos cumplan reglas explícitas antes de aceptarlos.",
    prompt: "En {target} acepta solo enteros de 1 a 5 y señala el campo si hay decimales o excesos.",
    task: "Conserva solo las puntuaciones enteras de 1 a 5 inclusive en [0,2,3.5,5,6]",
  },
  ko: {
    name: "데이터 검증",
    meaning: "입력을 받기 전에 정해진 규칙을 지키는지 확인합니다.",
    prompt: "{target} 평점 API는 1~5 정수만 허용하고 소수나 범위 오류를 필드에 표시해 주세요.",
    task: "[0,2,3.5,5,6]에서 1 이상 5 이하의 정수 평점만 남겨 줘",
  },
  fr: {
    name: "Validation des données",
    meaning: "Vérifie que les données suivent des règles précises avant de les accepter.",
    prompt: "En {target} accepte les entiers de 1 à 5 inclus et signale les erreurs sur le champ.",
    task: "Ne garde dans [0,2,3.5,5,6] que les notes entières de 1 à 5 inclus",
  },
  tags: "TypeScript JavaScript Python schema Zod Pydantic form input",
  related: ['api', 'middleware', 'serialization', 'regular-expression', 'vacuously-true', 'unit-test'],
  effect: [
    "Only {value} are whole numbers within the allowed range.",
    "只有 {value} 符合要求。小数和越界评分都被排除。",
    "範囲内の整数は {value} のみです。",
    "Solo {value} son enteros en el intervalo.",
    "범위 내 정수는 {value}뿐입니다.",
    "Seuls {value} sont des entiers dans la plage.",
  ],
  demo: () => [0, 2, 3.5, 5, 6].filter(rating => Number.isInteger(rating) && rating >= 1 && rating <= 5),
  expected: [2, 5],
} satisfies WordDefinition
