import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Gradient Accumulation",
    meaning: "Combine gradients across microbatches before an optimizer step.",
    prompt: "Fit a global batch of 64 in {target} with four replicas and two examples per device. Set accumulation steps and check loss scaling against a full batch.",
    task: "2 samples × 4 replicas × 8 microsteps → global batch",
  },
  zh: {
    name: "梯度累积",
    meaning: "累加多个小批次的梯度后，再做一次参数更新。",
    prompt: "{target} 训练有 4 个副本，每张卡只能放 2 条样本。想凑到全局批量 64，帮我配累积步数，核对梯度缩放和整批计算是否一致。",
    task: "2 samples × 4 replicas × 8 microsteps → global batch",
  },
  ja: {
    name: "勾配蓄積",
    meaning: "小バッチの勾配をためて一度に更新します。",
    prompt: "{target} で 4 台各 2 件から合計 64 にし、勾配の倍率を検証してください。",
    task: "2 samples × 4 replicas × 8 microsteps → global batch",
  },
  es: {
    name: "Acumulación de gradientes",
    meaning: "Acumula gradientes de microlotes antes de actualizar.",
    prompt: "Configura en {target} un lote de 64 con cuatro réplicas de dos y verifica el escalado.",
    task: "2 samples × 4 replicas × 8 microsteps → global batch",
  },
  ko: {
    name: "기울기 누적",
    meaning: "여러 작은 배치의 기울기를 모아 갱신해요.",
    prompt: "{target}에서 복제본 4개에 2개씩 담아 총 64개를 만들고 스케일을 확인해 주세요.",
    task: "2 samples × 4 replicas × 8 microsteps → global batch",
  },
  fr: {
    name: "Accumulation de gradients",
    meaning: "Cumule les gradients de micro-lots avant la mise à jour.",
    prompt: "Vise un lot de 64 en {target} avec quatre répliques de deux et vérifie la mise à l’échelle.",
    task: "2 samples × 4 replicas × 8 microsteps → global batch",
  },
  tags: "llm python 预训练 大模型 micro batch global batch 梯度累积",
  related: ['data-parallelism', 'mixed-precision', 'gradient-clipping'],
  demo: () => {
    const perDevice = 2
    const replicas = 4
    const steps = 8
    return perDevice * replicas * steps
  },
  expected: 64,
} satisfies WordDefinition
