import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Test Set",
    meaning: "Held-out examples reserved for final evaluation after model selection.",
    prompt: "Before reporting the final {target} score, check that no test customer appears in training or validation. Print overlapping IDs and block the report on leakage.",
    task: "train IDs [1,2,3] ∩ test IDs [3,4,5]",
  },
  zh: {
    name: "测试集",
    meaning: "选定模型后才用于最终评估的独立样本。",
    prompt: "{target} 最终评测出报告前，检查测试集客户有没有出现在训练集或验证集。打印重合 ID，发现泄漏就别发报告。",
    task: "train IDs [1,2,3] ∩ test IDs [3,4,5]",
  },
  ja: {
    name: "テストセット",
    meaning: "モデル選択後の最終評価用データです。",
    prompt: "{target} でテスト顧客が訓練や検証と重複したら ID を出し報告を止めてください。",
    task: "train IDs [1,2,3] ∩ test IDs [3,4,5]",
  },
  es: {
    name: "Conjunto de prueba",
    meaning: "Datos reservados para la evaluación final.",
    prompt: "En {target} bloquea el informe si clientes de prueba aparecen en entrenamiento o validación y lista los ID.",
    task: "train IDs [1,2,3] ∩ test IDs [3,4,5]",
  },
  ko: {
    name: "테스트 세트",
    meaning: "모델 선정 후 최종 평가할 데이터예요.",
    prompt: "{target}에서 테스트 고객이 훈련이나 검증과 겹치면 ID를 출력하고 보고를 중단해 주세요.",
    task: "train IDs [1,2,3] ∩ test IDs [3,4,5]",
  },
  fr: {
    name: "Jeu de test",
    meaning: "Données réservées à l’évaluation finale.",
    prompt: "En {target} bloque le rapport et liste les clients de test présents dans les autres jeux.",
    task: "train IDs [1,2,3] ∩ test IDs [3,4,5]",
  },
  tags: "heldout generalization 测试集",
  related: ['mean-squared-error', 'overfitting', 'cross-validation'],
  demo: () => {
    const train = new Set([1,2,3])
    return [3,4,5].filter(id => train.has(id))
  },
  expected: [3],
} satisfies WordDefinition
