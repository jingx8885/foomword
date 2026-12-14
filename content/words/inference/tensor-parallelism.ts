import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Tensor Parallelism",
    meaning: "Split a layer’s tensor operations over devices and combine partial results.",
    prompt: "Shard our {target} linear layer across two GPUs along the input dimension. Sum the partial outputs, add bias once and check against the unsharded layer.",
    task: "[1, 2, 3, 4] · [2, 1, 0, 3] → 2 shards → sum",
  },
  zh: {
    name: "张量并行",
    meaning: "把同一层的张量计算分到多台设备上，再合并部分结果。",
    prompt: "把 {target} 线性层沿输入维度切到两张卡上。先合并局部结果，偏置只加一次，最后和单卡输出对齐。",
    task: "[1, 2, 3, 4] · [2, 1, 0, 3] → 2 shards → sum",
  },
  ja: {
    name: "テンソル並列",
    meaning: "同じ層の計算を複数デバイスで分割し結果を合わせます。",
    prompt: "{target} の線形層を入力方向に GPU 2 台で分け、部分和に一度だけバイアスを加えて単体と比較してください。",
    task: "[1, 2, 3, 4] · [2, 1, 0, 3] → 2 shards → sum",
  },
  es: {
    name: "Paralelismo tensorial",
    meaning: "Divide operaciones de una capa entre dispositivos y combina resultados.",
    prompt: "Divide la capa lineal en {target} por la entrada entre dos GPU. Suma los parciales, añade el sesgo una vez y compara con una GPU.",
    task: "[1, 2, 3, 4] · [2, 1, 0, 3] → 2 shards → sum",
  },
  ko: {
    name: "텐서 병렬화",
    meaning: "한 층의 연산을 여러 장치에 나눠 결과를 합쳐요.",
    prompt: "{target} 선형층을 입력 차원에서 두 GPU로 나눠 부분합에 편향을 한 번만 더하고 단일 GPU와 비교해 주세요.",
    task: "[1, 2, 3, 4] · [2, 1, 0, 3] → 2 shards → sum",
  },
  fr: {
    name: "Parallélisme tensoriel",
    meaning: "Répartit les calculs d’une couche entre GPU et combine les résultats.",
    prompt: "Partage la couche linéaire en {target} sur deux GPU selon l’entrée. Additionne les résultats, ajoute le biais une fois et compare à un GPU.",
    task: "[1, 2, 3, 4] · [2, 1, 0, 3] → 2 shards → sum",
  },
  tags: "llm python 推理引擎 大模型 tp sharding all reduce multi gpu 张量并行",
  related: ['model-weights', 'tokenizer', 'chat-template'],
  demo: () => {
    const vector = [1, 2, 3, 4]
    const weights = [2, 1, 0, 3]
    const partials = [0, 2].map(offset => vector[offset] * weights[offset] + vector[offset + 1] * weights[offset + 1])
    return [partials, partials.reduce((sum, value) => sum + value)]
  },
  expected: [[4,12],16],
} satisfies WordDefinition
