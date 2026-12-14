import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Top-P",
    meaning: "Keep the smallest highest-probability set whose cumulative probability reaches the threshold.",
    prompt: "The {target} sampler drops the token that crosses the Top-P cutoff. Include it, renormalize retained probabilities and test when the first token alone exceeds the threshold.",
    task: "P = [0.5, 0.3, 0.15, 0.05] · p = 0.75",
  },
  zh: {
    name: "Top-P 核采样",
    meaning: "从高概率开始累加，保留刚好达到或超过阈值的最小候选集合。",
    prompt: "{target} 采样器把让累计概率越过阈值的那个词元也删了。把它保留下来，重新归一化，再测首个词元就超过阈值的情况。",
    task: "P = [0.5, 0.3, 0.15, 0.05] · p = 0.75",
  },
  ja: {
    name: "Top-P サンプリング",
    meaning: "確率の高い順に合計が閾値に達するまで残します。",
    prompt: "{target} で閾値を超えるトークンが消えます。それを含めて再正規化し、先頭だけで超える場合もテストしてください。",
    task: "P = [0.5, 0.3, 0.15, 0.05] · p = 0.75",
  },
  es: {
    name: "Muestreo Top-P",
    meaning: "Toma el conjunto mínimo de mayor probabilidad que alcanza el umbral acumulado.",
    prompt: "El muestreador en {target} elimina el token que cruza el umbral. Inclúyelo, renormaliza y prueba el caso en que basta el primero.",
    task: "P = [0.5, 0.3, 0.15, 0.05] · p = 0.75",
  },
  ko: {
    name: "Top-P 샘플링",
    meaning: "높은 확률부터 누적해 임계값에 도달하는 최소 집합을 남겨요.",
    prompt: "{target}에서 임계값을 넘기는 토큰이 빠져요. 그 토큰까지 포함해 재정규화하고 첫 토큰만으로 넘는 경우도 검사해 주세요.",
    task: "P = [0.5, 0.3, 0.15, 0.05] · p = 0.75",
  },
  fr: {
    name: "Échantillonnage Top-P",
    meaning: "Conserve les tokens les plus probables jusqu’au seuil cumulé.",
    prompt: "En {target}, le token qui franchit le seuil disparaît. Inclus-le, renormalise et teste le cas où le premier suffit.",
    task: "P = [0.5, 0.3, 0.15, 0.05] · p = 0.75",
  },
  tags: "llm python 推理引擎 大模型 topp nucleus sampling cumulative probability 核采样",
  related: ['decode', 'logits', 'temperature'],
  demo: () => {
    const sorted = [0.5, 0.3, 0.15, 0.05]
    let cumulative = 0
    const kept = []
    for (const probability of sorted) {
      kept.push(probability)
      cumulative += probability
      if (cumulative >= 0.75) break
    }
    return kept
  },
  expected: [0.5,0.3],
} satisfies WordDefinition
