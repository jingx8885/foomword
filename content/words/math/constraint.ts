import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Constraint",
    meaning: "A condition that every feasible solution must satisfy.",
    prompt: "Filter the {target} staffing options by minimum coverage and total budget. Explain which constraint rejected each invalid plan.",
    task: "n ∈ [2,4,6,8] · n ≥ 4 · 3n ≤ 18",
  },
  zh: {
    name: "约束条件",
    meaning: "可行解必须满足的限制。",
    prompt: "给 {target} 排班器加两条硬约束，最低在岗人数和总预算。筛掉不可行方案，标出各自违反了哪一条。",
    task: "n ∈ [2,4,6,8] · n ≥ 4 · 3n ≤ 18",
  },
  ja: {
    name: "制約条件",
    meaning: "実行可能な解が満たす条件です。",
    prompt: "{target} で人員下限と予算を確認し、不採用の理由を示してください。",
    task: "n ∈ [2,4,6,8] · n ≥ 4 · 3n ≤ 18",
  },
  es: {
    name: "Restricción",
    meaning: "Condición que toda solución válida debe cumplir.",
    prompt: "Filtra turnos en {target} por personal mínimo y presupuesto y explica cada rechazo.",
    task: "n ∈ [2,4,6,8] · n ≥ 4 · 3n ≤ 18",
  },
  ko: {
    name: "제약 조건",
    meaning: "가능한 해가 충족해야 할 조건이에요.",
    prompt: "{target}에서 최소 인원과 예산으로 근무표를 걸러 제외 사유를 알려 주세요.",
    task: "n ∈ [2,4,6,8] · n ≥ 4 · 3n ≤ 18",
  },
  fr: {
    name: "Contrainte",
    meaning: "Condition nécessaire à une solution admissible.",
    prompt: "Filtre les plannings en {target} par effectif minimal et budget et explique les refus.",
    task: "n ∈ [2,4,6,8] · n ≥ 4 · 3n ≤ 18",
  },
  tags: "feasible limit 约束",
  related: ['variable', 'equation', 'objective-function'],
  demo: () => {
    return [2,4,6,8].filter(count => count*3<=18 && count>=4)
  },
  expected: [4,6],
} satisfies WordDefinition
