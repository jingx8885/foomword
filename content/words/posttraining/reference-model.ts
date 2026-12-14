import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Reference Model",
    meaning: "A baseline model used to compare the updated policy’s behavior.",
    prompt: "Freeze the {target} DPO reference in evaluation mode, exclude its parameters from the optimizer and recheck its scores after an update.",
    task: "reference scores before / after = [−3,−4] / [−3,−4] → unchanged?",
  },
  zh: {
    name: "参考模型",
    meaning: "为训练中的策略提供比较基准的模型。",
    prompt: "把 {target} DPO 的参考模型冻结并切到评估模式，参数从优化器里移除。更新一次策略后，确认参考模型分数没变。",
    task: "reference scores before / after = [−3,−4] / [−3,−4] → unchanged?",
  },
  ja: {
    name: "参照モデル",
    meaning: "学習中の方策と比較する基準です。",
    prompt: "{target} の参照を評価モードで固定し、最適化から除いて更新後のスコアを確認してください。",
    task: "reference scores before / after = [−3,−4] / [−3,−4] → unchanged?",
  },
  es: {
    name: "Modelo de referencia",
    meaning: "Base para comparar la política actualizada.",
    prompt: "Congela la referencia de DPO en {target}, exclúyela del optimizador y comprueba sus puntuaciones tras actualizar.",
    task: "reference scores before / after = [−3,−4] / [−3,−4] → unchanged?",
  },
  ko: {
    name: "참조 모델",
    meaning: "갱신 중인 정책의 비교 기준이에요.",
    prompt: "{target}에서 참조 모델을 평가 모드로 고정하고 옵티마이저에서 제외해 갱신 후 점수를 확인해 주세요.",
    task: "reference scores before / after = [−3,−4] / [−3,−4] → unchanged?",
  },
  fr: {
    name: "Modèle de référence",
    meaning: "Base de comparaison de la politique entraînée.",
    prompt: "Fige la référence DPO en {target}, exclus-la de l’optimiseur et vérifie ses scores après mise à jour.",
    task: "reference scores before / after = [−3,−4] / [−3,−4] → unchanged?",
  },
  tags: "llm python 后训练 大模型 frozen policy baseline 参考策略",
  related: ['alignment', 'rlhf', 'dpo'],
  demo: () => {
    const before = [-3,-4]
    const after = [-3,-4]
    return before.every((score,index) => score === after[index])
  },
  expected: true,
} satisfies WordDefinition
