import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Overfitting",
    meaning: "The model fits training details that fail to generalize to new data.",
    prompt: "Plot training and validation loss together in {target}. Mark where validation deteriorates while training improves and retain the best validation checkpoint.",
    task: "train [0.8,0.5,0.3] · validation [0.9,0.6,0.7] · first diverging epoch",
  },
  zh: {
    name: "过拟合",
    meaning: "模型过度适应训练样本的细节，遇到新数据表现变差。",
    prompt: "用 {target} 把训练和验证损失画在一张图上。标出训练继续变好、验证却开始变差的位置，保留验证表现最好的版本。",
    task: "train [0.8,0.5,0.3] · validation [0.9,0.6,0.7] · first diverging epoch",
  },
  ja: {
    name: "過学習",
    meaning: "訓練例に適応しすぎ未知データに弱くなることです。",
    prompt: "{target} で両損失が離れる時点を示し検証が最良の重みを残してください。",
    task: "train [0.8,0.5,0.3] · validation [0.9,0.6,0.7] · first diverging epoch",
  },
  es: {
    name: "Sobreajuste",
    meaning: "Aprende detalles que no se generalizan.",
    prompt: "En {target} marca cuándo sube la pérdida de validación mientras baja la de entrenamiento y guarda el mejor modelo.",
    task: "train [0.8,0.5,0.3] · validation [0.9,0.6,0.7] · first diverging epoch",
  },
  ko: {
    name: "과적합",
    meaning: "훈련 데이터에 지나치게 맞춰 새 데이터에 약해져요.",
    prompt: "{target}로 두 손실이 갈라지는 시점을 표시하고 검증 최적 모델을 보관해 주세요.",
    task: "train [0.8,0.5,0.3] · validation [0.9,0.6,0.7] · first diverging epoch",
  },
  fr: {
    name: "Surapprentissage",
    meaning: "Le modèle apprend des détails qui ne se généralisent pas.",
    prompt: "En {target} marque la divergence des pertes et garde le meilleur modèle sur validation.",
    task: "train [0.8,0.5,0.3] · validation [0.9,0.6,0.7] · first diverging epoch",
  },
  tags: "generalization gap validation 过拟合",
  related: ['test-set', 'mean-squared-error', 'cross-validation'],
  demo: () => {
    const train = [0.8,0.5,0.3]
    const valid = [0.9,0.6,0.7]
    return valid.findIndex((loss,index) => index>0 && loss>valid[index-1] && train[index]<train[index-1])+1
  },
  expected: 3,
} satisfies WordDefinition
