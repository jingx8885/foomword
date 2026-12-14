import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "KV Cache",
    meaning: "Stores attention keys and values for earlier tokens so decoding can reuse them.",
    prompt: "Our {target} inference server runs out of memory on long chats. We have 24 GiB, with 14 GiB for weights and 2 GiB for workspace. For 32 layers, 8 KV heads, head size 128 and FP16, show the KV cache per 8192-token request and the theoretical concurrency limit.",
    task: "24 GiB GPU − 14 GiB weights − 2 GiB workspace. Estimate the maximum number of 8K requests. K + V · 32 × 8 KV heads × 128 × 8192 tokens × FP16",
  },
  zh: {
    name: "KV 缓存",
    meaning: "保存前面词元的注意力键和值，生成后续词元时可以复用。",
    prompt: "{target} 推理服务跑长对话会爆显存。卡上有 24 GiB，权重占 14 GiB，工作区预留 2 GiB。模型 32 层、8 个 KV 头、头维度 128，缓存用 FP16。帮我算一条 8192 词元请求的 KV 缓存，理论上能并发几条？",
    task: "总显存 24 GiB，权重占 14 GiB，工作区占 2 GiB。估算最多能容纳几条 8K 请求。 K + V · 32 × 8 KV heads × 128 × 8192 tokens × FP16",
  },
  ja: {
    name: "KV キャッシュ",
    meaning: "過去のキーと値を保存し、後続の生成に再利用します。",
    prompt: "{target} の推論で長い対話がメモリ不足になります。24 GiB のうち重み 14 GiB、作業領域 2 GiB。32 層、KV ヘッド 8、次元 128、FP16 で 8192 トークンの KV キャッシュ量と理論上の同時件数を求めてください。",
    task: "総容量 24 GiB、重み 14 GiB、作業領域 2 GiB。8K の最大同時件数を見積もる。 K + V · 32 × 8 KV heads × 128 × 8192 tokens × FP16",
  },
  es: {
    name: "Caché KV",
    meaning: "Guarda claves y valores previos para reutilizarlos en la generación.",
    prompt: "El servidor en {target} agota los 24 GiB con diálogos largos. Reserva 14 GiB para pesos y 2 GiB de trabajo. Con 32 capas, 8 cabezas KV, dimensión 128 y FP16, calcula la caché de una petición de 8192 tokens y el máximo teórico simultáneo.",
    task: "24 GiB totales, 14 GiB de pesos y 2 GiB de trabajo. Estima el máximo de peticiones de 8K. K + V · 32 × 8 KV heads × 128 × 8192 tokens × FP16",
  },
  ko: {
    name: "KV 캐시",
    meaning: "이전 토큰의 키와 값을 저장해 다음 생성에서 재사용해요.",
    prompt: "{target} 추론 서버의 24 GiB 중 가중치가 14 GiB, 작업 공간이 2 GiB입니다. 32개 층, KV 헤드 8개, 헤드 차원 128, FP16일 때 8192 토큰 요청당 KV 캐시와 이론상 최대 동시 요청 수를 계산해 주세요.",
    task: "전체 24 GiB, 가중치 14 GiB, 작업 공간 2 GiB로 8K 최대 요청 수를 추정하세요. K + V · 32 × 8 KV heads × 128 × 8192 tokens × FP16",
  },
  fr: {
    name: "Cache KV",
    meaning: "Conserve les clés et valeurs des tokens précédents pour le décodage.",
    prompt: "Le serveur en {target} sature en conversation longue. Sur 24 GiB, réserve 14 GiB aux poids et 2 GiB au travail. Avec 32 couches, 8 têtes KV de dimension 128 et FP16, calcule le cache par requête de 8192 tokens et la concurrence maximale théorique.",
    task: "Sur 24 GiB, les poids occupent 14 GiB et le travail 2 GiB. Estime le nombre maximal de requêtes de 8K. K + V · 32 × 8 KV heads × 128 × 8192 tokens × FP16",
  },
  tags: "llm python 推理引擎 大模型 key value memory gqa attention 显存 键值缓存",
  related: ['prefill', 'paged-attention', 'prefix-caching'],
  demo: () => {
    const layers = 32
    const kvHeads = 8
    const headSize = 128
    const tokens = 8192
    const availableGiB = 24 - 14 - 2
    const cacheMiB = 2 * layers * kvHeads * headSize * tokens * 2 / 2 ** 20
    return { cacheMiB, availableGiB, requests: Math.floor(availableGiB * 1024 / cacheMiB) }
  },
  expected: { cacheMiB: 1024, availableGiB: 8, requests: 8 },
  effect: [
    'Each 8K request needs {cacheMiB} MiB. The remaining {availableGiB} GiB fits at most {requests} requests before allocator overhead.',
    '每条 8K 请求用掉 {cacheMiB} MiB。还剩 {availableGiB} GiB，不计分配开销，理论上最多并发 {requests} 条。',
    '8K で 1 件 {cacheMiB} MiB。残り {availableGiB} GiB には割り当てコストを除き最大 {requests} 件入ります。',
    'Cada petición de 8K usa {cacheMiB} MiB. En {availableGiB} GiB caben hasta {requests} sin contar la sobrecarga.',
    '8K 요청당 {cacheMiB} MiB입니다. 할당 비용을 제외하면 남은 {availableGiB} GiB로 최대 {requests}개를 처리합니다.',
    'Chaque requête de 8K prend {cacheMiB} MiB. Les {availableGiB} GiB restants en accueillent au plus {requests}, hors surcoût.',
  ],
} satisfies WordDefinition
