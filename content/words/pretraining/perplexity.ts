import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Perplexity",
    meaning: "Exponential of the mean negative log probability measured in nats per token.",
    prompt: "Add perplexity to the {target} eval report. Exponentiate the global token-weighted loss once and flag runs with different tokenizers before comparison.",
    task: "mean NLL = ln(4) nats · PPL = exp(mean NLL)",
  },
  zh: {
    name: "困惑度",
    meaning: "对以自然对数计算的每词元平均负对数概率取指数。",
    prompt: "给 {target} 评测报告补困惑度。先算所有有效词元的平均损失，再统一取指数；分词器不同的实验单独标记。",
    task: "mean NLL = ln(4) nats · PPL = exp(mean NLL)",
  },
  ja: {
    name: "パープレキシティ",
    meaning: "平均負対数尤度を自然指数に戻した値です。",
    prompt: "{target} の全体平均損失を指数化し、トークナイザーが異なる結果は区別してください。",
    task: "mean NLL = ln(4) nats · PPL = exp(mean NLL)",
  },
  es: {
    name: "Perplejidad",
    meaning: "Exponencial de la pérdida media en nats por token.",
    prompt: "Aplica en {target} la exponencial a la pérdida global y separa los resultados con tokenizadores distintos.",
    task: "mean NLL = ln(4) nats · PPL = exp(mean NLL)",
  },
  ko: {
    name: "퍼플렉서티",
    meaning: "토큰당 평균 음의 자연로그 확률에 지수를 취한 값이에요.",
    prompt: "{target}로 전체 평균 손실의 지수를 구하고 토크나이저가 다른 실험은 표시해 주세요.",
    task: "mean NLL = ln(4) nats · PPL = exp(mean NLL)",
  },
  fr: {
    name: "Perplexité",
    meaning: "Exponentielle de la perte moyenne en nats par token.",
    prompt: "En {target} applique l’exponentielle à la perte globale et distingue les tokenizers différents.",
    task: "mean NLL = ln(4) nats · PPL = exp(mean NLL)",
  },
  tags: "llm python 预训练 大模型 ppl entropy 困惑度",
  related: ['checkpoint', 'validation-loss', 'scaling-law'],
  effect: [
    "A mean loss of ln(4) gives a perplexity of {value}, equivalent to choosing uniformly among four options.",
    "平均损失是 ln(4)，困惑度就是 {value}，相当于每次在四个等可能选项中猜一个。",
    "平均損失 ln(4) なら困惑度は {value}。等確率の 4 択に相当します。",
    "Una pérdida media ln(4) da perplejidad {value}, equivalente a cuatro opciones equiprobables.",
    "평균 손실 ln(4)는 혼란도 {value}로, 같은 확률의 네 선택지에 해당합니다.",
    "Une perte moyenne de ln(4) donne une perplexité de {value}, soit quatre possibilités équiprobables.",
  ],
  demo: () => {
    const meanLoss = Math.log(4)
    return Math.exp(meanLoss)
  },
  expected: 4,
} satisfies WordDefinition
