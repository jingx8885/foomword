import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Quantization",
    meaning: "Represent values at lower precision using a mapping such as a scale and zero point.",
    prompt: "Can we fit the {target} service on one GPU with INT8 weights? Compare memory, task accuracy and latency on the same prompts against FP16.",
    task: "round(weight / 0.1) · weights = [−0.32, 0.18, 0.91]",
  },
  zh: {
    name: "量化",
    meaning: "用缩放因子、零点等把数值映射到更低精度的表示。",
    prompt: "{target} 推理服务把权重量化到 INT8 后能不能放进单卡？用同一批输入对比 FP16 的显存、任务准确率和延迟。",
    task: "round(weight / 0.1) · weights = [−0.32, 0.18, 0.91]",
  },
  ja: {
    name: "量子化",
    meaning: "スケールやゼロ点で低精度の表現に変換します。",
    prompt: "{target} で INT8 重みなら GPU 1 台に収まりますか。同じ入力で FP16 とメモリ、精度、遅延を比較してください。",
    task: "round(weight / 0.1) · weights = [−0.32, 0.18, 0.91]",
  },
  es: {
    name: "Cuantización",
    meaning: "Representación de menor precisión mediante escalas y puntos cero.",
    prompt: "¿Cabe el servicio en {target} en una GPU con INT8? Compara memoria, precisión y latencia con FP16 usando las mismas entradas.",
    task: "round(weight / 0.1) · weights = [−0.32, 0.18, 0.91]",
  },
  ko: {
    name: "양자화",
    meaning: "스케일과 영점 등을 써서 더 낮은 정밀도로 나타내요.",
    prompt: "{target} 서비스가 INT8로 한 GPU에 들어갈까요? 같은 입력으로 FP16과 메모리, 정확도, 지연을 비교해 주세요.",
    task: "round(weight / 0.1) · weights = [−0.32, 0.18, 0.91]",
  },
  fr: {
    name: "Quantification",
    meaning: "Représentation moins précise à l’aide d’une échelle et d’un point zéro.",
    prompt: "Le service en {target} tient-il sur un GPU en INT8 ? Compare mémoire, précision et latence au FP16 avec les mêmes entrées.",
    task: "round(weight / 0.1) · weights = [−0.32, 0.18, 0.91]",
  },
  tags: "llm python 推理引擎 大模型 int8 int4 fp16 awq gptq precision 量化",
  related: ['model-weights', 'tokenizer', 'chat-template'],
  demo: () => {
    const scale = 0.1
    return [-0.32, 0.18, 0.91].map(weight => Math.round(weight / scale))
  },
  expected: [-3,2,9],
} satisfies WordDefinition
