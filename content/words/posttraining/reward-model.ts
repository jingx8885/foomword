import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Reward Model",
    meaning: "A trained scorer estimating how well a response meets preferences.",
    prompt: "Evaluate the {target} reward model on held-out pairs. List cases where the rejected answer scores higher and check for length bias.",
    task: "scores (chosen,rejected) = [(3,1),(2,4),(5,3)] → correct ordering",
  },
  zh: {
    name: "奖励模型",
    meaning: "根据偏好数据训练出的打分模型，用于估计回答符合偏好的程度。",
    prompt: "用 {target} 在留出的偏好对上评估奖励模型。列出非优选回答得分更高的样本，看看是不是偏爱长回答。",
    task: "scores (chosen,rejected) = [(3,1),(2,4),(5,3)] → correct ordering",
  },
  ja: {
    name: "報酬モデル",
    meaning: "選好に合う度合いを推定する学習済みモデルです。",
    prompt: "{target} で評価ペアの逆順位を抽出し長文への偏りを調べてください。",
    task: "scores (chosen,rejected) = [(3,1),(2,4),(5,3)] → correct ordering",
  },
  es: {
    name: "Modelo de recompensa",
    meaning: "Modelo entrenado para puntuar según preferencias.",
    prompt: "Busca en {target} pares de validación con orden invertido y comprueba sesgo de longitud.",
    task: "scores (chosen,rejected) = [(3,1),(2,4),(5,3)] → correct ordering",
  },
  ko: {
    name: "보상 모델",
    meaning: "답변의 선호도를 추정하도록 훈련한 모델이에요.",
    prompt: "{target} 검증 쌍에서 역전된 점수를 찾고 긴 답에 대한 편향을 확인해 주세요.",
    task: "scores (chosen,rejected) = [(3,1),(2,4),(5,3)] → correct ordering",
  },
  fr: {
    name: "Modèle de récompense",
    meaning: "Modèle entraîné à noter selon les préférences.",
    prompt: "Repère en {target} les classements inversés sur validation et vérifie le biais de longueur.",
    task: "scores (chosen,rejected) = [(3,1),(2,4),(5,3)] → correct ordering",
  },
  tags: "llm python 后训练 大模型 rm scoring pairwise 奖励模型",
  related: ['preference-pair', 'chosen-response', 'rejected-response'],
  demo: () => {
    const pairs = [[3,1],[2,4],[5,3]]
    return pairs.map(([chosen,rejected]) => chosen > rejected)
  },
  expected: [true,false,true],
} satisfies WordDefinition
