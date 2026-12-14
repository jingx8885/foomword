import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Training Set",
    meaning: "Examples used to fit model parameters.",
    prompt: "Split the {target} forecast data by date. Fit normalization only on the first 80 percent and keep later rows out of the training pipeline.",
    task: "chronological IDs [1,2,3,4,5] · train first 80%",
  },
  zh: {
    name: "训练集",
    meaning: "用于学习模型参数的样本集合。",
    prompt: "用 {target} 按日期切分预测数据。前 80% 用来训练并拟合归一化参数，后面的数据不能参与拟合。",
    task: "chronological IDs [1,2,3,4,5] · train first 80%",
  },
  ja: {
    name: "訓練セット",
    meaning: "パラメータを学ぶための例です。",
    prompt: "{target} で時系列の先頭 80% だけから正規化係数を求めてください。",
    task: "chronological IDs [1,2,3,4,5] · train first 80%",
  },
  es: {
    name: "Conjunto de entrenamiento",
    meaning: "Ejemplos usados para ajustar parámetros.",
    prompt: "Divide por fecha en {target} y ajusta la normalización solo en el primer 80%.",
    task: "chronological IDs [1,2,3,4,5] · train first 80%",
  },
  ko: {
    name: "훈련 세트",
    meaning: "파라미터 학습에 쓰는 예시예요.",
    prompt: "{target}에서 시간순 앞 80%만 사용해 정규화 계수를 맞춰 주세요.",
    task: "chronological IDs [1,2,3,4,5] · train first 80%",
  },
  fr: {
    name: "Jeu d’entraînement",
    meaning: "Exemples servant à ajuster les paramètres.",
    prompt: "En {target} sépare par date et ajuste la normalisation sur les premiers 80% seulement.",
    task: "chronological IDs [1,2,3,4,5] · train first 80%",
  },
  tags: "train split 训练集",
  related: ['loss-function', 'gradient-descent', 'linear-regression'],
  demo: () => {
    const rows = [1,2,3,4,5]
    return rows.slice(0,Math.floor(rows.length*0.8))
  },
  expected: [1,2,3,4],
} satisfies WordDefinition
