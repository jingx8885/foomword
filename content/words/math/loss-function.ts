import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Loss Function",
    meaning: "A numerical penalty for discrepancies between predictions and targets.",
    prompt: "A few outliers dominate the {target} price fit. Compare absolute and squared losses on identical residuals and show each outlier’s contribution.",
    task: "errors = [1,−1,4] → [MAE,MSE]",
  },
  zh: {
    name: "损失函数",
    meaning: "把预测和真实目标的差距量化成惩罚值。",
    prompt: "{target} 价格拟合被几个极端值带偏了。对同一组残差算绝对损失和平方损失，把异常点各自的贡献列出来。",
    task: "errors = [1,−1,4] → [MAE,MSE]",
  },
  ja: {
    name: "損失関数",
    meaning: "予測と正解の差を数値化します。",
    prompt: "{target} で同じ残差の絶対損失と二乗損失を比べ、外れ値の寄与を示してください。",
    task: "errors = [1,−1,4] → [MAE,MSE]",
  },
  es: {
    name: "Función de pérdida",
    meaning: "Penaliza la diferencia entre predicción y objetivo.",
    prompt: "En {target} compara pérdidas absolutas y cuadráticas y muestra el efecto de valores extremos.",
    task: "errors = [1,−1,4] → [MAE,MSE]",
  },
  ko: {
    name: "손실 함수",
    meaning: "예측과 정답의 차이에 비용을 매겨요.",
    prompt: "{target}로 같은 잔차의 절대 손실과 제곱 손실을 비교하고 이상치 영향을 보여 주세요.",
    task: "errors = [1,−1,4] → [MAE,MSE]",
  },
  fr: {
    name: "Fonction de perte",
    meaning: "Pénalise les écarts entre prédiction et cible.",
    prompt: "Compare pertes absolues et quadratiques en {target} et isole la contribution des extrêmes.",
    task: "errors = [1,−1,4] → [MAE,MSE]",
  },
  tags: "objective mae mse 损失函数",
  related: ['training-set', 'gradient-descent', 'linear-regression'],
  demo: () => {
    const errors = [1,-1,4]
    return [errors.reduce((sum,error) => sum+Math.abs(error),0)/3,errors.reduce((sum,error) => sum+error**2,0)/3]
  },
  expected: [2,6],
} satisfies WordDefinition
