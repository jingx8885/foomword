import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Position Encoding",
    meaning: "Adds information about token order or relative distance.",
    prompt: "After resuming a sequence in {target}, position IDs restart at zero. Offset them by the cached length and compare rotary embeddings with a full pass.",
    task: "cached = 4 · new positions = offset + [0,1,2]",
  },
  zh: {
    name: "位置编码",
    meaning: "给模型提供词元顺序或相对距离信息。",
    prompt: "{target} 续接序列时位置编号又从 0 开始了。把已缓存长度加到偏移里，检查旋转位置编码能否和整段计算对齐。",
    task: "cached = 4 · new positions = offset + [0,1,2]",
  },
  ja: {
    name: "位置符号化",
    meaning: "順序や相対距離をモデルに伝えます。",
    prompt: "{target} の継続位置にキャッシュ長を足し、回転位置表現を一括処理と比較してください。",
    task: "cached = 4 · new positions = offset + [0,1,2]",
  },
  es: {
    name: "Codificación posicional",
    meaning: "Aporta orden o distancia relativa.",
    prompt: "Corrige el reinicio de posiciones en {target} con la longitud en caché y compara RoPE con el pase completo.",
    task: "cached = 4 · new positions = offset + [0,1,2]",
  },
  ko: {
    name: "위치 인코딩",
    meaning: "순서나 상대 거리 정보를 전달해요.",
    prompt: "{target}에서 캐시 길이만큼 위치를 옮기고 RoPE를 전체 계산과 비교해 주세요.",
    task: "cached = 4 · new positions = offset + [0,1,2]",
  },
  fr: {
    name: "Encodage de position",
    meaning: "Fournit l’ordre ou les distances relatives.",
    prompt: "Décale les positions en {target} de la taille du cache et compare RoPE au passage complet.",
    task: "cached = 4 · new positions = offset + [0,1,2]",
  },
  tags: "llm python 预训练 大模型 rope rotary embedding position ids 位置编码",
  related: ['transformer', 'self-attention', 'causal-mask'],
  demo: () => {
    const offset = 4
    return [0,1,2].map(index => offset + index)
  },
  expected: [4,5,6],
} satisfies WordDefinition
