import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Top-K",
    meaning: "Keep the K highest-scoring candidate tokens before sampling.",
    prompt: "Limit the {target} completion menu to five suggestions. Return original token IDs in descending score order and resolve ties by smaller ID.",
    task: "P = [0.1, 0.5, 0.15, 0.25] · K = 2 → IDs",
  },
  zh: {
    name: "Top-K 采样",
    meaning: "采样前只保留分数最高的 K 个候选词元。",
    prompt: "{target} 补全菜单只显示最可能的 5 个候选。分数从高到低排，保留原词元 ID，同分时让 ID 小的在前。",
    task: "P = [0.1, 0.5, 0.15, 0.25] · K = 2 → IDs",
  },
  ja: {
    name: "Top-K サンプリング",
    meaning: "上位 K 個の候補だけを残します。",
    prompt: "{target} の補完を上位 5 件にし、元の ID を保ってスコア降順、同点なら ID 昇順で返してください。",
    task: "P = [0.1, 0.5, 0.15, 0.25] · K = 2 → IDs",
  },
  es: {
    name: "Muestreo Top-K",
    meaning: "Conserva los K candidatos con mejores puntuaciones.",
    prompt: "Limita el menú en {target} a cinco sugerencias. Ordena por puntuación, devuelve los ID originales y desempata por ID menor.",
    task: "P = [0.1, 0.5, 0.15, 0.25] · K = 2 → IDs",
  },
  ko: {
    name: "Top-K 샘플링",
    meaning: "점수가 높은 K개 후보만 남겨요.",
    prompt: "{target} 자동완성은 상위 다섯 개만 점수순으로 표시하고 원래 ID를 유지해 동점이면 작은 ID를 먼저 보여 주세요.",
    task: "P = [0.1, 0.5, 0.15, 0.25] · K = 2 → IDs",
  },
  fr: {
    name: "Échantillonnage Top-K",
    meaning: "Garde les K candidats aux scores les plus élevés.",
    prompt: "Limite la complétion en {target} à cinq choix. Trie par score décroissant, garde les ID et départage par ID croissant.",
    task: "P = [0.1, 0.5, 0.15, 0.25] · K = 2 → IDs",
  },
  tags: "llm python 推理引擎 大模型 topk sampling candidate cutoff 采样",
  related: ['decode', 'logits', 'temperature'],
  demo: () => {
    const scores = [0.1, 0.5, 0.15, 0.25]
    return scores.map((score, id) => ({ id, score })).sort((left, right) => right.score - left.score).slice(0, 2).map(item => item.id)
  },
  expected: [1,3],
} satisfies WordDefinition
