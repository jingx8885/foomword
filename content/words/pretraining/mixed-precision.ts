import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Mixed Precision",
    meaning: "Use different numerical precisions for operations with different stability needs.",
    prompt: "Our {target} FP16 run overflows. Log nonfinite gradients, unscale before clipping and compare a short run against FP32.",
    task: "FP16 · scaled gradients = [128, 256, −64] · scale = 128 → unscale",
  },
  zh: {
    name: "混合精度",
    meaning: "根据稳定性需求为不同计算选择不同的数值精度。",
    prompt: "{target} 开 FP16 后梯度溢出了。记下首次非有限梯度，裁剪前先取消缩放，用相同输入和 FP32 跑几步对比。",
    task: "FP16 · scaled gradients = [128, 256, −64] · scale = 128 → unscale",
  },
  ja: {
    name: "混合精度",
    meaning: "計算に応じて数値精度を使い分けます。",
    prompt: "{target} で FP16 の非有限勾配を記録し、クリップ前に倍率を戻して FP32 と比較してください。",
    task: "FP16 · scaled gradients = [128, 256, −64] · scale = 128 → unscale",
  },
  es: {
    name: "Precisión mixta",
    meaning: "Combina precisiones según la estabilidad necesaria.",
    prompt: "Registra gradientes no finitos en {target} FP16, deshaz la escala antes del recorte y compara con FP32.",
    task: "FP16 · scaled gradients = [128, 256, −64] · scale = 128 → unscale",
  },
  ko: {
    name: "혼합 정밀도",
    meaning: "연산에 따라 다른 정밀도를 써요.",
    prompt: "{target} FP16의 비유한 기울기를 기록하고 클리핑 전에 스케일을 복원해 FP32와 비교해 주세요.",
    task: "FP16 · scaled gradients = [128, 256, −64] · scale = 128 → unscale",
  },
  fr: {
    name: "Précision mixte",
    meaning: "Adapte la précision au besoin de stabilité.",
    prompt: "Repère les gradients non finis en {target} FP16, annule l’échelle avant écrêtage et compare au FP32.",
    task: "FP16 · scaled gradients = [128, 256, −64] · scale = 128 → unscale",
  },
  tags: "llm python 预训练 大模型 bf16 fp16 fp32 amp 混合精度",
  related: ['data-parallelism', 'gradient-accumulation', 'gradient-clipping'],
  demo: () => {
    const scaled = [128,256,-64]
    return scaled.map(gradient => gradient / 128)
  },
  expected: [1,2,-0.5],
} satisfies WordDefinition
