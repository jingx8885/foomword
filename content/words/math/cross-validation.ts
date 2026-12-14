import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Cross-Validation",
    meaning: "Rotate held-out subsets to evaluate how consistently a model generalizes.",
    prompt: "Run grouped cross-validation in {target} with one fold per customer group. Ensure every row is validated once and report the spread across folds.",
    task: "IDs [1…6] · fold = index % 3 · validation IDs",
  },
  zh: {
    name: "交叉验证",
    meaning: "轮流留出不同子集做验证，观察模型在不同划分上的稳定性。",
    prompt: "用 {target} 按客户分组做交叉验证。同一客户别跨折，每行恰好验证一次，输出各折分数的波动范围。",
    task: "IDs [1…6] · fold = index % 3 · validation IDs",
  },
  ja: {
    name: "交差検証",
    meaning: "検証用の部分集合を順に入れ替えます。",
    prompt: "{target} で顧客別に分け全行を一度ずつ検証し、各分割のばらつきを出してください。",
    task: "IDs [1…6] · fold = index % 3 · validation IDs",
  },
  es: {
    name: "Validación cruzada",
    meaning: "Rota subconjuntos de validación para evaluar la estabilidad.",
    prompt: "Agrupa clientes en {target} sin dividirlos entre pliegues y verifica cada fila una vez.",
    task: "IDs [1…6] · fold = index % 3 · validation IDs",
  },
  ko: {
    name: "교차 검증",
    meaning: "검증 부분집합을 바꾸며 안정성을 확인해요.",
    prompt: "{target}로 고객별 폴드를 나누고 각 행을 한 번씩 검증해 점수 편차를 보여 주세요.",
    task: "IDs [1…6] · fold = index % 3 · validation IDs",
  },
  fr: {
    name: "Validation croisée",
    meaning: "Alterne les sous-ensembles de validation pour mesurer la stabilité.",
    prompt: "Groupe les clients en {target} sans les séparer entre plis et valide chaque ligne une fois.",
    task: "IDs [1…6] · fold = index % 3 · validation IDs",
  },
  tags: "k fold cv 交叉验证",
  related: ['test-set', 'mean-squared-error', 'overfitting'],
  demo: () => {
    const ids = [1,2,3,4,5,6]
    return [0,1,2].map(fold => ids.filter((_,index) => index%3===fold))
  },
  expected: [[1,4],[2,5],[3,6]],
} satisfies WordDefinition
