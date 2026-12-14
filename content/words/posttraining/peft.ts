import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "PEFT",
    meaning: "Parameter-efficient fine-tuning adapts a model by training a small subset of parameters.",
    prompt: "The {target} adapter checkpoint is as large as the base model. Audit trainable tensors, save only the adapter and verify reload with the same base revision.",
    task: "25,000 trainable / 5,000,000 total → %",
  },
  zh: {
    name: "参数高效微调",
    meaning: "只训练一小部分参数来适配任务的一类方法。",
    prompt: "{target} 适配器存出来和基座一样大。检查哪些张量在更新，改成只保存适配器，再用相同版本基座验证能重新加载。",
    task: "25,000 trainable / 5,000,000 total → %",
  },
  ja: {
    name: "パラメータ効率の良い微調整",
    meaning: "少数のパラメータだけで適応します。",
    prompt: "{target} の更新対象を調べアダプターだけ保存し、同じベースで再読込してください。",
    task: "25,000 trainable / 5,000,000 total → %",
  },
  es: {
    name: "Ajuste eficiente en parámetros",
    meaning: "Adapta entrenando pocos parámetros.",
    prompt: "Revisa tensores entrenables en {target}, guarda solo el adaptador y recárgalo sobre la misma base.",
    task: "25,000 trainable / 5,000,000 total → %",
  },
  ko: {
    name: "파라미터 효율 미세조정",
    meaning: "일부 파라미터만 훈련해 작업에 맞춰요.",
    prompt: "{target}에서 학습 텐서를 점검하고 어댑터만 저장해 같은 베이스에 다시 불러오세요.",
    task: "25,000 trainable / 5,000,000 total → %",
  },
  fr: {
    name: "Ajustement économe en paramètres",
    meaning: "Adapte en entraînant peu de paramètres.",
    prompt: "Vérifie les tenseurs en {target}, sauvegarde seulement l’adaptateur et recharge-le sur la même base.",
    task: "25,000 trainable / 5,000,000 total → %",
  },
  tags: "llm python 后训练 大模型 parameter efficient adapter 参数高效",
  related: ['sft', 'fine-tuning', 'lora'],
  demo: () => {
    const trainable = 25000
    const total = 5000000
    return trainable / total * 100
  },
  expected: 0.5,
} satisfies WordDefinition
