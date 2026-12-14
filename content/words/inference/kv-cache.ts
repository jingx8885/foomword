import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "KV Cache",
    meaning: "Stores attention keys and values for earlier tokens so decoding can reuse them.",
    prompt: "Our {target} server runs out of memory on long chats. Estimate KV cache per request using KV heads, layers, head dimension and dtype. How many 8K requests fit after weights?",
    task: "K + V · 32 layers × 8 KV heads × 128 × 1024 tokens × FP16 → MiB",
  },
  zh: {
    name: "KV 缓存",
    meaning: "保存前面词元的注意力键和值，生成后续词元时可以复用。",
    prompt: "{target} 服务一跑长对话就爆显存。按 KV 头数、层数、头维度和精度算单请求缓存，扣掉权重和工作区后能同时跑几条 8K 请求？",
    task: "K + V · 32 layers × 8 KV heads × 128 × 1024 tokens × FP16 → MiB",
  },
  ja: {
    name: "KV キャッシュ",
    meaning: "過去のキーと値を保存し、後続の生成に再利用します。",
    prompt: "{target} で長い対話がメモリ不足になります。KV ヘッド数、層数、次元、型から容量を求め、重みを除いて 8K を何件処理できるか見積もってください。",
    task: "K + V · 32 layers × 8 KV heads × 128 × 1024 tokens × FP16 → MiB",
  },
  es: {
    name: "Caché KV",
    meaning: "Guarda claves y valores previos para reutilizarlos en la generación.",
    prompt: "En {target} se agota la memoria con diálogos largos. Calcula caché por cabezas KV, capas, dimensión y tipo. ¿Cuántas peticiones de 8K caben tras los pesos?",
    task: "K + V · 32 layers × 8 KV heads × 128 × 1024 tokens × FP16 → MiB",
  },
  ko: {
    name: "KV 캐시",
    meaning: "이전 토큰의 키와 값을 저장해 다음 생성에서 재사용해요.",
    prompt: "{target}에서 긴 대화 시 메모리가 부족해요. KV 헤드, 층, 차원, 자료형으로 요청당 메모리와 가중치를 뺀 뒤 가능한 8K 동시 요청 수를 계산해 주세요.",
    task: "K + V · 32 layers × 8 KV heads × 128 × 1024 tokens × FP16 → MiB",
  },
  fr: {
    name: "Cache KV",
    meaning: "Conserve les clés et valeurs des tokens précédents pour le décodage.",
    prompt: "Les longs dialogues saturent la mémoire en {target}. Estime le cache par couches, têtes KV, dimension et type. Combien de requêtes 8K tiennent après les poids ?",
    task: "K + V · 32 layers × 8 KV heads × 128 × 1024 tokens × FP16 → MiB",
  },
  tags: "llm python 推理引擎 大模型 key value memory gqa attention 显存 键值缓存",
  related: ['prefill', 'paged-attention', 'prefix-caching'],
  demo: () => {
    const layers = 32
    const kvHeads = 8
    const headSize = 128
    const tokens = 1024
    return 2 * layers * kvHeads * headSize * tokens * 2 / 2 ** 20
  },
  expected: 128,
} satisfies WordDefinition
