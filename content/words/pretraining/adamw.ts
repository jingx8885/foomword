import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "AdamW",
    meaning: "An adaptive optimizer that applies weight decay separately from the gradient update.",
    prompt: "Audit AdamW groups in {target}. Exclude bias and normalization scales from decay under our recipe and verify no parameter appears twice.",
    task: "w = 2 · lr = 0.01 · decay = 0.1 · normalized Adam update = 0.5",
  },
  zh: {
    name: "AdamW 优化器",
    meaning: "把权重衰减与自适应梯度更新分开的优化器。",
    prompt: "帮我核对 {target} 的 AdamW 参数组。按当前训练方案，偏置和归一化缩放不做衰减，检查有没有参数重复加入。",
    task: "w = 2 · lr = 0.01 · decay = 0.1 · normalized Adam update = 0.5",
  },
  ja: {
    name: "AdamW",
    meaning: "重み減衰を勾配更新から分ける最適化手法です。",
    prompt: "{target} の AdamW でバイアスと正規化を減衰から外し重複を調べてください。",
    task: "w = 2 · lr = 0.01 · decay = 0.1 · normalized Adam update = 0.5",
  },
  es: {
    name: "AdamW",
    meaning: "Optimizador adaptativo con decaimiento desacoplado.",
    prompt: "Revisa grupos AdamW en {target}, excluye sesgos y normalización del decaimiento y detecta duplicados.",
    task: "w = 2 · lr = 0.01 · decay = 0.1 · normalized Adam update = 0.5",
  },
  ko: {
    name: "AdamW",
    meaning: "가중치 감쇠와 적응형 갱신을 분리해요.",
    prompt: "{target} AdamW에서 편향과 정규화 감쇠를 빼고 중복 등록을 확인해 주세요.",
    task: "w = 2 · lr = 0.01 · decay = 0.1 · normalized Adam update = 0.5",
  },
  fr: {
    name: "AdamW",
    meaning: "Optimiseur adaptatif à décroissance des poids découplée.",
    prompt: "Contrôle les groupes AdamW en {target}, exclus biais et normalisation de la décroissance et repère les doublons.",
    task: "w = 2 · lr = 0.01 · decay = 0.1 · normalized Adam update = 0.5",
  },
  tags: "llm python 预训练 大模型 optimizer weight decay 优化器",
  related: ['next-token-prediction', 'cross-entropy', 'backpropagation'],
  demo: () => {
    const weight = 2
    const rate = 0.01
    const decay = 0.1
    const normalizedUpdate = 0.5
    return weight * (1-rate*decay) - rate*normalizedUpdate
  },
  expected: 1.993,
} satisfies WordDefinition
