import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Logits",
    meaning: "Raw model scores for each vocabulary item before normalization.",
    prompt: "Our {target} sampler produces NaN on large logits. Stabilize softmax by subtracting the row maximum and verify probabilities sum to one.",
    task: "softmax([1000, 1001]) · 3 decimals",
  },
  zh: {
    name: "未归一化分数",
    meaning: "模型为词表中每个候选词元输出的原始分数。",
    prompt: "{target} 采样器遇到很大的 logits 就出现 NaN。做 softmax 前先减去每行最大值，再验证每行概率之和为 1。",
    task: "softmax([1000, 1001]) · 3 decimals",
  },
  ja: {
    name: "ロジット",
    meaning: "正規化前の候補トークンごとのスコアです。",
    prompt: "{target} で大きなロジットが NaN になります。行最大値を引いて softmax を安定化し、確率の総和を確認してください。",
    task: "softmax([1000, 1001]) · 3 decimals",
  },
  es: {
    name: "Logits",
    meaning: "Puntuaciones del vocabulario antes de normalizar.",
    prompt: "El muestreador en {target} da NaN con logits grandes. Resta el máximo de la fila antes de softmax y comprueba que las probabilidades sumen uno.",
    task: "softmax([1000, 1001]) · 3 decimals",
  },
  ko: {
    name: "로짓",
    meaning: "정규화하기 전 어휘별 원점수예요.",
    prompt: "{target} 샘플러에 큰 로짓을 넣으면 NaN이 돼요. 행 최댓값을 빼고 소프트맥스 합이 1인지 확인해 주세요.",
    task: "softmax([1000, 1001]) · 3 decimals",
  },
  fr: {
    name: "Logits",
    meaning: "Scores bruts du vocabulaire avant normalisation.",
    prompt: "L’échantillonneur en {target} produit NaN sur de grands logits. Soustrais le maximum de chaque ligne et vérifie que les probabilités totalisent un.",
    task: "softmax([1000, 1001]) · 3 decimals",
  },
  tags: "llm python 推理引擎 大模型 scores softmax vocabulary 原始分数",
  related: ['decode', 'temperature', 'top-k'],
  demo: () => {
    const logits = [1000, 1001]
    const weights = logits.map(score => Math.exp(score - Math.max(...logits)))
    const total = weights.reduce((sum, weight) => sum + weight)
    return weights.map(weight => Number((weight / total).toFixed(3)))
  },
  expected: [0.269,0.731],
} satisfies WordDefinition
