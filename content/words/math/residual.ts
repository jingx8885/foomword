import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Residual",
    meaning: "Observed value minus the fitted value for a sample.",
    prompt: "Compute signed residuals in {target} as actual minus predicted. Group by price band to spot systematic underestimation of expensive items.",
    task: "actual [8,10,12] − predicted [7,12,12]",
  },
  zh: {
    name: "残差",
    meaning: "一个样本的观测值减去拟合值。",
    prompt: "用 {target} 按实际值减预测值算带符号的残差。按价格区间分组，看看高价商品是不是总被低估。",
    task: "actual [8,10,12] − predicted [7,12,12]",
  },
  ja: {
    name: "残差",
    meaning: "観測値から当てはめ値を引いた差です。",
    prompt: "{target} で実測から予測を引き、価格帯別に過小評価を調べてください。",
    task: "actual [8,10,12] − predicted [7,12,12]",
  },
  es: {
    name: "Residuo",
    meaning: "Valor observado menos valor ajustado.",
    prompt: "Calcula observado menos predicho en {target} y busca subestimación por franja de precios.",
    task: "actual [8,10,12] − predicted [7,12,12]",
  },
  ko: {
    name: "잔차",
    meaning: "관측값에서 적합값을 뺀 값이에요.",
    prompt: "{target}로 실제값에서 예측값을 빼고 가격대별 과소평가를 확인해 주세요.",
    task: "actual [8,10,12] − predicted [7,12,12]",
  },
  fr: {
    name: "Résidu",
    meaning: "Valeur observée moins valeur ajustée.",
    prompt: "Soustrais la prédiction de l’observation en {target} et cherche une sous-estimation par gamme de prix.",
    task: "actual [8,10,12] − predicted [7,12,12]",
  },
  tags: "regression error 残差",
  related: ['test-set', 'mean-squared-error', 'overfitting'],
  demo: () => {
    const actual = [8,10,12]
    const predicted = [7,12,12]
    return actual.map((value,index) => value-predicted[index])
  },
  expected: [1,-2,0],
} satisfies WordDefinition
