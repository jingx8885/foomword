import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Next-token Prediction",
    meaning: "Predict the following token from the preceding context.",
    prompt: "Loss collapses on the first step in {target}. Print input-label pairs and check whether the model is copying the current token or shifting twice.",
    task: "IDs [1,8,4,2] → inputs / labels · shift = 1",
  },
  zh: {
    name: "下一词元预测",
    meaning: "根据已有上下文预测紧接着的词元。",
    prompt: "{target} 训练第一步损失就接近零。打印输入和标签的对应关系，查查是不是在抄当前词元，或是数据和模型各移了一次位。",
    task: "IDs [1,8,4,2] → inputs / labels · shift = 1",
  },
  ja: {
    name: "次トークン予測",
    meaning: "文脈から直後のトークンを予測します。",
    prompt: "{target} で損失が急落します。入力と正解を並べ、ずれなしや二重シフトを検出してください。",
    task: "IDs [1,8,4,2] → inputs / labels · shift = 1",
  },
  es: {
    name: "Predicción del siguiente token",
    meaning: "Predice la unidad siguiente según el contexto.",
    prompt: "La pérdida cae en {target}. Imprime pares y detecta etiquetas sin desplazar o desplazadas dos veces.",
    task: "IDs [1,8,4,2] → inputs / labels · shift = 1",
  },
  ko: {
    name: "다음 토큰 예측",
    meaning: "문맥으로 다음 토큰을 예측해요.",
    prompt: "{target}에서 손실이 급락해요. 입력과 라벨을 비교해 이동 누락이나 이중 이동을 찾아 주세요.",
    task: "IDs [1,8,4,2] → inputs / labels · shift = 1",
  },
  fr: {
    name: "Prédiction du token suivant",
    meaning: "Prédit le token qui suit le contexte.",
    prompt: "La perte chute en {target}. Affiche entrées et cibles et détecte un décalage absent ou double.",
    task: "IDs [1,8,4,2] → inputs / labels · shift = 1",
  },
  tags: "llm python 预训练 大模型 ntp labels autoregressive language modeling 预测",
  related: ['cross-entropy', 'backpropagation', 'adamw'],
  demo: () => {
    const ids = [1,8,4,2]
    return { input: ids.slice(0,-1), labels: ids.slice(1) }
  },
  expected: {input:[1,8,4],labels:[8,4,2]},
} satisfies WordDefinition
