import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Model Weights",
    meaning: "Learned parameters loaded to perform inference.",
    prompt: "Before the {target} server loads a 7B model, estimate FP16 weight memory separately from KV cache and workspace. Reject configurations that exceed the GPU budget.",
    task: "7B × FP16 → GB (10⁹ B)",
  },
  zh: {
    name: "模型权重",
    meaning: "训练得到的参数，推理时需要加载它们完成计算。",
    prompt: "{target} 服务启动前先算一下 7B 模型的 FP16 权重占多少显存。KV 缓存和工作区分开列，超过可用显存就提前报错。",
    task: "7B × FP16 → GB (10⁹ B)",
  },
  ja: {
    name: "モデル重み",
    meaning: "推論時に読み込む学習済みのパラメータです。",
    prompt: "{target} サーバーで 7B の FP16 重み、KV キャッシュ、作業領域を別々に見積もり、容量超過なら起動前に知らせてください。",
    task: "7B × FP16 → GB (10⁹ B)",
  },
  es: {
    name: "Pesos del modelo",
    meaning: "Parámetros aprendidos que se cargan para inferir.",
    prompt: "Antes de iniciar el servicio en {target}, estima los pesos FP16 de 7B por separado de caché KV y memoria de trabajo. Rechaza excesos.",
    task: "7B × FP16 → GB (10⁹ B)",
  },
  ko: {
    name: "모델 가중치",
    meaning: "추론할 때 불러오는 학습된 파라미터예요.",
    prompt: "{target} 서버에서 7B FP16 가중치와 KV 캐시, 작업 공간을 따로 계산하고 메모리 초과 설정을 차단해 주세요.",
    task: "7B × FP16 → GB (10⁹ B)",
  },
  fr: {
    name: "Poids du modèle",
    meaning: "Paramètres appris chargés pour l’inférence.",
    prompt: "Au démarrage du serveur en {target}, estime les poids FP16 d’un 7B séparément du cache KV et de l’espace de travail. Refuse tout dépassement.",
    task: "7B × FP16 → GB (10⁹ B)",
  },
  tags: "llm python 推理引擎 大模型 parameters safetensors fp16 vram 权重",
  related: ['tokenizer', 'chat-template', 'quantization'],
  demo: () => {
    const parameters = 7_000_000_000
    const bytesPerParameter = 2
    return parameters * bytesPerParameter / 1e9
  },
  expected: 14,
} satisfies WordDefinition
