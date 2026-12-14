import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Cross-Entropy",
    meaning: "With one correct label, the loss is its negative log probability.",
    prompt: "Recompute the {target} training loss from target probabilities. Mask padding and divide by the valid target count, not the padded length.",
    task: "p = [0.5, 0.25] · mean(−ln p)",
  },
  zh: {
    name: "交叉熵",
    meaning: "单个正确标签对应的交叉熵是模型给它的概率取负对数。",
    prompt: "用 {target} 根据正确标签的概率重算训练损失。屏蔽填充位置，分母只算有效标签，别把补齐的长度算进去。",
    task: "p = [0.5, 0.25] · mean(−ln p)",
  },
  ja: {
    name: "交差エントロピー",
    meaning: "正解の確率の負の対数です。",
    prompt: "{target} でパディングを除き、有効な正解数で損失を平均してください。",
    task: "p = [0.5, 0.25] · mean(−ln p)",
  },
  es: {
    name: "Entropía cruzada",
    meaning: "Con etiqueta única es el logaritmo negativo de su probabilidad.",
    prompt: "Recalcula la pérdida en {target} omitiendo relleno y dividiendo por el número de etiquetas válidas.",
    task: "p = [0.5, 0.25] · mean(−ln p)",
  },
  ko: {
    name: "교차 엔트로피",
    meaning: "정답 확률에 음의 로그를 취한 값이에요.",
    prompt: "{target}로 패딩을 빼고 유효 라벨 수로 나눠 손실을 다시 구해 주세요.",
    task: "p = [0.5, 0.25] · mean(−ln p)",
  },
  fr: {
    name: "Entropie croisée",
    meaning: "Avec une cible unique, c’est l’opposé du logarithme de sa probabilité.",
    prompt: "Recalcule la perte en {target} en excluant le remplissage du total et du dénominateur.",
    task: "p = [0.5, 0.25] · mean(−ln p)",
  },
  tags: "llm python 预训练 大模型 negative log likelihood nll ce 交叉熵",
  related: ['next-token-prediction', 'backpropagation', 'adamw'],
  demo: () => {
    const probs = [0.5,0.25]
    return Number((-probs.reduce((total,prob) => total + Math.log(prob),0) / probs.length).toFixed(4))
  },
  expected: 1.0397,
} satisfies WordDefinition
