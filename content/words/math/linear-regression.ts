import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 1,
  order: 28,
  en: {
    name: "Linear Regression",
    meaning: "Fit a linear relationship between input features and a numeric target.",
    prompt: "Can we estimate export time from row count? Fit a linear regression in {target} to past jobs, hold back the most recent week and show where we underestimate large exports.",
    task: "Fit a least-squares line to (1,3), (2,5), (3,7) and predict y at x=5",
  },
  zh: {
    name: "线性回归",
    meaning: "用输入特征的线性组合加上截距来拟合数值型目标。",
    prompt: "能根据行数预估导出耗时吗？用 {target} 对历史任务做线性回归，留出最近一周做验证，重点找出大文件耗时被低估的区间。",
    task: "用最小二乘法拟合 (1,3)、(2,5)、(3,7) 并预测 x=5 时的 y",
  },
  ja: {
    name: "線形回帰",
    meaning: "入力の特徴量と予測したい数値との関係を線形モデルで近似します。",
    prompt: "行数からエクスポート時間を予測できますか。{target} で過去のジョブに線形回帰を当て、直近 1 週間を検証用に残して大規模な処理の過小評価を調べてください。",
    task: "(1,3)、(2,5)、(3,7) に最小二乗法で直線を当てはめ、x=5 での y を予測して",
  },
  es: {
    name: "Regresión lineal",
    meaning: "Ajusta una relación lineal entre los atributos de entrada y una variable numérica.",
    prompt: "¿Podemos estimar el tiempo de exportación por número de filas? Ajusta una regresión lineal en {target}, reserva la última semana y localiza qué exportaciones grandes subestimamos.",
    task: "Ajusta una recta por mínimos cuadrados a (1,3), (2,5), (3,7) y predice y para x=5",
  },
  ko: {
    name: "선형 회귀",
    meaning: "입력 특성과 수치형 목표 사이의 관계를 선형 모델로 근사합니다.",
    prompt: "행 수로 내보내기 시간을 예측할 수 있을까요? {target}로 과거 작업에 선형 회귀를 적용하고 최근 일주일은 검증용으로 남겨 대용량 작업을 과소평가한 구간을 찾아 주세요.",
    task: "(1,3), (2,5), (3,7)에 최소제곱법으로 직선을 맞추고 x=5에서 y를 예측해 줘",
  },
  fr: {
    name: "Régression linéaire",
    meaning: "On ajuste une relation linéaire entre les caractéristiques d’entrée et une cible numérique.",
    prompt: "Peut-on prévoir la durée d’export selon le nombre de lignes ? Ajuste une régression linéaire en {target}, réserve la dernière semaine et repère les gros exports sous-estimés.",
    task: "Ajuste une droite par moindres carrés à (1,3), (2,5), (3,7) et prédis y pour x=5",
  },
  tags: "Python scikit-learn R statistics OLS prediction ML",
  related: ['gradient-descent', 'mean-squared-error', 'numerical-differentiation'],
  demo: () => {
    const points = [[1, 3], [2, 5], [3, 7]]
    const meanX = points.reduce((sum, [input]) => sum + input, 0) / points.length
    const meanY = points.reduce((sum, [, output]) => sum + output, 0) / points.length
    const cross = points.reduce((sum, [input, output]) => sum + (input - meanX) * (output - meanY), 0)
    const squared = points.reduce((sum, [input]) => sum + (input - meanX) ** 2, 0)
    return meanY + cross / squared * (5 - meanX)
  },
  expected: 11,
} satisfies WordDefinition
