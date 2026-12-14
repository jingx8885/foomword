import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Gradient Clipping",
    meaning: "Limit gradient magnitude before updating parameters.",
    prompt: "Large gradient spikes derail our {target} run. Clip by global norm after accumulation and log the pre-clip norm and clipping frequency.",
    task: "gradient = [3,4] · max L2 norm = 2.5",
  },
  zh: {
    name: "梯度裁剪",
    meaning: "更新参数前限制梯度大小，避免步幅过大。",
    prompt: "{target} 训练偶尔出现梯度尖峰。累积完成后按全局范数裁剪，记录裁剪前范数和触发频率。",
    task: "gradient = [3,4] · max L2 norm = 2.5",
  },
  ja: {
    name: "勾配クリッピング",
    meaning: "更新前に勾配の大きさを制限します。",
    prompt: "{target} で蓄積後に全体ノルムを制限し、制限前の値と頻度を記録してください。",
    task: "gradient = [3,4] · max L2 norm = 2.5",
  },
  es: {
    name: "Recorte de gradientes",
    meaning: "Limita la magnitud del gradiente antes de actualizar.",
    prompt: "Recorta por norma global tras acumular en {target} y registra norma previa y frecuencia.",
    task: "gradient = [3,4] · max L2 norm = 2.5",
  },
  ko: {
    name: "기울기 클리핑",
    meaning: "갱신 전 기울기 크기를 제한해요.",
    prompt: "{target}에서 누적 후 전역 노름을 제한하고 이전 값과 빈도를 기록해 주세요.",
    task: "gradient = [3,4] · max L2 norm = 2.5",
  },
  fr: {
    name: "Écrêtage du gradient",
    meaning: "Limite la norme avant mise à jour.",
    prompt: "Limite la norme globale après accumulation en {target} et note la norme initiale et la fréquence.",
    task: "gradient = [3,4] · max L2 norm = 2.5",
  },
  tags: "llm python 预训练 大模型 norm clip 梯度裁剪",
  related: ['data-parallelism', 'gradient-accumulation', 'mixed-precision'],
  demo: () => {
    const gradients = [3,4]
    const scale = Math.min(1, 2.5 / Math.hypot(...gradients))
    return gradients.map(value => value * scale)
  },
  expected: [1.5,2],
} satisfies WordDefinition
