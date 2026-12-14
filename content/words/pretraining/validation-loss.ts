import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Validation Loss",
    meaning: "Average objective on held-out examples without updating model parameters.",
    prompt: "The {target} validation metric changes with batch size. Aggregate loss sums and valid token counts across devices before dividing.",
    task: "mean losses = [2,1] · valid tokens = [30,70] → weighted mean",
  },
  zh: {
    name: "验证损失",
    meaning: "不更新参数，在留出的样本上计算的平均损失。",
    prompt: "{target} 验证集换个批量大小，损失就变了。跨卡先汇总损失总和与有效词元数，最后再相除。",
    task: "mean losses = [2,1] · valid tokens = [30,70] → weighted mean",
  },
  ja: {
    name: "検証損失",
    meaning: "重みを更新せず別のデータで測る損失です。",
    prompt: "{target} で全 GPU の損失合計と有効語数を集めてから平均してください。",
    task: "mean losses = [2,1] · valid tokens = [30,70] → weighted mean",
  },
  es: {
    name: "Pérdida de validación",
    meaning: "Pérdida en datos reservados sin actualizar parámetros.",
    prompt: "En {target} suma pérdidas y tokens válidos entre dispositivos antes de dividir para evitar sesgo por lote.",
    task: "mean losses = [2,1] · valid tokens = [30,70] → weighted mean",
  },
  ko: {
    name: "검증 손실",
    meaning: "가중치를 바꾸지 않고 별도 데이터로 평가한 손실이에요.",
    prompt: "{target}에서 각 장치 손실 총합과 유효 토큰 수를 모은 뒤 나눠 주세요.",
    task: "mean losses = [2,1] · valid tokens = [30,70] → weighted mean",
  },
  fr: {
    name: "Perte de validation",
    meaning: "Perte sur des données réservées sans modifier les poids.",
    prompt: "En {target} cumule pertes et tokens valides sur tous les GPU avant de diviser.",
    task: "mean losses = [2,1] · valid tokens = [30,70] → weighted mean",
  },
  tags: "llm python 预训练 大模型 held out eval loss 验证损失",
  related: ['checkpoint', 'perplexity', 'scaling-law'],
  demo: () => {
    const batches = [{ loss: 2, tokens: 30 },{ loss: 1, tokens: 70 }]
    return batches.reduce((sum,batch) => sum + batch.loss * batch.tokens,0) / 100
  },
  expected: 1.3,
} satisfies WordDefinition
