import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 8,
  order: 27,
  en: {
    name: "Softmax",
    meaning: "Convert scores into probabilities by dividing each exponential by the sum of all exponentials.",
    task: "Convert logits [1000,1001,1002] to probabilities with a stable softmax and round each to three decimals",
  },
  zh: {
    name: "归一化指数函数",
    meaning: "把每个分数的指数值除以所有指数值之和，得到一组总和为 1 的概率。",
    task: "使用数值稳定的 softmax 将分数 [1000,1001,1002] 转为概率，各保留三位小数",
  },
  ja: {
    name: "ソフトマックス関数",
    meaning: "各スコアの指数関数の値をその総和で割り、確率に変換します。",
    task: "ロジット [1000,1001,1002] を数値的に安定な softmax で確率に変換し、小数第 3 位まで丸めて",
  },
  es: {
    name: "Función softmax",
    meaning: "Convierte puntuaciones en probabilidades dividiendo cada exponencial entre la suma de todas.",
    task: "Aplica un softmax numéricamente estable a [1000,1001,1002] y redondea cada probabilidad a tres decimales",
  },
  ko: {
    name: "소프트맥스 함수",
    meaning: "각 점수에 지수 함수를 적용하고 전체 합으로 나눠 확률로 바꿉니다.",
    task: "로짓 [1000,1001,1002]에 수치적으로 안정적인 softmax를 적용해 각 확률을 소수점 셋째 자리까지 반올림해 줘",
  },
  fr: {
    name: "Fonction softmax",
    meaning: "Chaque exponentielle divisée par la somme de toutes les exponentielles transforme un score en probabilité.",
    task: "Applique un softmax numériquement stable aux logits [1000,1001,1002] et arrondis chaque probabilité à trois décimales",
  },
  tags: "Python PyTorch TensorFlow ML classification logits neural network",
  related: ['sigmoid', 'relu', 'gradient-descent'],
  demo: () => {
    const scores = [1000, 1001, 1002]
    const peak = Math.max(...scores)
    const weights = scores.map(score => Math.exp(score - peak))
    const total = weights.reduce((sum, weight) => sum + weight, 0)
    return weights.map(weight => Number((weight / total).toFixed(3)))
  },
  expected: [0.09, 0.245, 0.665],
} satisfies WordDefinition
