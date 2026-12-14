import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "LoRA",
    meaning: "Learn a low-rank weight update while keeping the original matrix frozen.",
    prompt: "Attach rank-8 LoRA adapters to the {target} attention projections. List matched layers and verify the trainable parameter count against r × (in + out) per matrix.",
    task: "W: 4096 × 4096 · rank = 8 · A + B parameters",
  },
  zh: {
    name: "低秩适配",
    meaning: "冻结原始权重矩阵，用两个低秩矩阵的乘积学习增量。",
    prompt: "给 {target} 注意力投影层挂上秩为 8 的 LoRA。列出实际命中的层，按每层 r × (输入维度 + 输出维度) 核对可训练参数量。",
    task: "W: 4096 × 4096 · rank = 8 · A + B parameters",
  },
  ja: {
    name: "低ランク適応",
    meaning: "重みを固定し小さな行列の積で更新を学びます。",
    prompt: "{target} の注意投影にランク 8 の LoRA を付け、対象層とパラメータ数を検証してください。",
    task: "W: 4096 × 4096 · rank = 8 · A + B parameters",
  },
  es: {
    name: "Adaptación de bajo rango",
    meaning: "Aprende una actualización de bajo rango con la matriz base fija.",
    prompt: "Aplica LoRA de rango 8 a proyecciones en {target} y comprueba las capas y parámetros entrenables.",
    task: "W: 4096 × 4096 · rank = 8 · A + B parameters",
  },
  ko: {
    name: "저랭크 적응",
    meaning: "기본 가중치를 고정하고 저랭크 행렬 곱으로 변화량을 학습해요.",
    prompt: "{target} 어텐션 투영에 랭크 8 LoRA를 달고 대상 층과 학습 파라미터 수를 확인해 주세요.",
    task: "W: 4096 × 4096 · rank = 8 · A + B parameters",
  },
  fr: {
    name: "Adaptation de faible rang",
    meaning: "Apprend une mise à jour de faible rang sur une matrice figée.",
    prompt: "Ajoute LoRA de rang 8 aux projections en {target} et vérifie les couches et le nombre de paramètres entraînés.",
    task: "W: 4096 × 4096 · rank = 8 · A + B parameters",
  },
  tags: "llm python 后训练 大模型 low rank adaptation adapter rank 低秩",
  related: ['sft', 'fine-tuning', 'peft'],
  demo: () => {
    const input = 4096
    const output = 4096
    const rank = 8
    return rank * (input + output)
  },
  expected: 65536,
} satisfies WordDefinition
