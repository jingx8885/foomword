import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Learning Rate",
    meaning: "Scales the optimizer’s parameter updates.",
    prompt: "Implement 100 updates of linear warmup in {target}. Log learning rate per optimizer step and verify gradient accumulation does not accelerate the schedule.",
    task: "linear warmup = 100 updates · peak = 0.001 · steps = [0,50,100,150]",
  },
  zh: {
    name: "学习率",
    meaning: "控制优化器每次更新参数时的步幅。",
    prompt: "在 {target} 里做 100 次参数更新的线性预热。每次优化器更新才记一次学习率，确认梯度累积没让进度提前走完。",
    task: "linear warmup = 100 updates · peak = 0.001 · steps = [0,50,100,150]",
  },
  ja: {
    name: "学習率",
    meaning: "パラメータ更新の幅を調整します。",
    prompt: "{target} で 100 更新の線形ウォームアップを実装し、勾配蓄積で進みすぎないか確認してください。",
    task: "linear warmup = 100 updates · peak = 0.001 · steps = [0,50,100,150]",
  },
  es: {
    name: "Tasa de aprendizaje",
    meaning: "Escala las actualizaciones del optimizador.",
    prompt: "Programa 100 pasos de calentamiento lineal en {target} y comprueba que la acumulación no los acelere.",
    task: "linear warmup = 100 updates · peak = 0.001 · steps = [0,50,100,150]",
  },
  ko: {
    name: "학습률",
    meaning: "파라미터 갱신 폭을 조절해요.",
    prompt: "{target}로 100회 선형 워밍업을 만들고 기울기 누적으로 일정이 빨라지지 않는지 확인해 주세요.",
    task: "linear warmup = 100 updates · peak = 0.001 · steps = [0,50,100,150]",
  },
  fr: {
    name: "Taux d’apprentissage",
    meaning: "Règle l’amplitude des mises à jour.",
    prompt: "Programme 100 mises à jour de chauffe linéaire en {target} sans avancer à chaque micro-lot.",
    task: "linear warmup = 100 updates · peak = 0.001 · steps = [0,50,100,150]",
  },
  tags: "llm python 预训练 大模型 lr warmup schedule 学习率",
  related: ['next-token-prediction', 'cross-entropy', 'backpropagation'],
  demo: () => {
    return [0,50,100,150].map(step => 0.001 * Math.min(step/100,1))
  },
  expected: [0,0.0005,0.001,0.001],
} satisfies WordDefinition
