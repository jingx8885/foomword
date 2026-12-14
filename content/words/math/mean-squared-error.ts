import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 1,
  order: 29,
  en: {
    name: "Mean Squared Error",
    meaning: "Average the squared prediction errors so large misses carry more weight.",
    prompt: "The new forecast looks better on the chart but scores worse. Compare mean squared error on identical timestamps in {target} and list the five misses that contribute most to the increase.",
    task: "Compute MSE for predictions [3,5,9] and targets [2,7,8]",
  },
  zh: {
    name: "均方误差",
    meaning: "对预测误差的平方取平均，让较大的偏差受到更重的惩罚。",
    prompt: "新预测曲线看起来更贴合，指标却变差了。用 {target} 按同一批时间戳对齐新旧预测，重算均方误差，列出让误差增加最多的五个点。",
    task: "预测值为 [3,5,9]，真实值为 [2,7,8]，求均方误差",
  },
  ja: {
    name: "平均二乗誤差",
    meaning: "予測誤差の二乗を平均して、大きなずれをより強く評価します。",
    prompt: "新しい予測はグラフ上で良く見えるのに指標が悪化しました。{target} で時刻を揃えて平均二乗誤差を比較し、悪化への寄与が大きい 5 点を出してください。",
    task: "予測値 [3,5,9] と正解値 [2,7,8] の平均二乗誤差を計算して",
  },
  es: {
    name: "Error cuadrático medio",
    meaning: "Promedia las diferencias al cuadrado para penalizar más los errores grandes.",
    prompt: "La curva nueva parece mejor pero puntúa peor. Compara en {target} el error cuadrático medio en las mismas marcas de tiempo y señala los cinco puntos que más lo empeoran.",
    task: "Calcula el error cuadrático medio de las predicciones [3,5,9] respecto a los objetivos [2,7,8]",
  },
  ko: {
    name: "평균 제곱 오차",
    meaning: "예측 오차를 제곱해 평균을 내므로 큰 오차에 더 큰 가중치가 붙습니다.",
    prompt: "새 예측 그래프는 더 좋아 보이는데 지표는 나빠졌어요. {target}로 같은 시각의 예측을 맞춰 평균제곱오차를 비교하고 악화에 가장 크게 기여한 다섯 지점을 찾아 주세요.",
    task: "예측값 [3,5,9]와 실제값 [2,7,8]의 평균 제곱 오차를 구해 줘",
  },
  fr: {
    name: "Erreur quadratique moyenne",
    meaning: "La moyenne des carrés des erreurs de prédiction pénalise davantage les grands écarts.",
    prompt: "La nouvelle courbe semble meilleure mais le score baisse. Compare en {target} l’erreur quadratique moyenne aux mêmes instants et relève les cinq points qui expliquent le plus sa hausse.",
    task: "Calcule l’erreur quadratique moyenne pour les prédictions [3,5,9] et les cibles [2,7,8]",
  },
  tags: "MSE Python scikit-learn PyTorch loss regression metric",
  related: ['gradient-descent', 'linear-regression', 'numerical-differentiation'],
  demo: () => {
    const targets = [2, 7, 8]
    const predictions = [3, 5, 9]
    return predictions.reduce((sum, value, index) => sum + (value - targets[index]) ** 2, 0) / targets.length
  },
  expected: 2,
} satisfies WordDefinition
