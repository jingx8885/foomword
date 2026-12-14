import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 3,
  order: 25,
  en: {
    name: "Expected Value",
    meaning: "For discrete outcomes, add each possible value multiplied by its probability.",
    task: "Estimate the expected wait in ms for delays [10,30,70] with probabilities [0.5,0.25,0.25]",
  },
  zh: {
    name: "期望值",
    meaning: "对于离散结果，将每个可能值乘以对应概率后求和。",
    task: "等待时间为 [10,30,70] 毫秒，对应概率为 [0.5,0.25,0.25]，求等待时间的期望",
  },
  ja: {
    name: "期待値",
    meaning: "離散的な結果では各値にその確率を掛け、全て足し合わせます。",
    task: "待ち時間 [10,30,70] ms の確率が順に [0.5,0.25,0.25] のとき、待ち時間の期待値を求めて",
  },
  es: {
    name: "Valor esperado",
    meaning: "Para resultados discretos, suma cada valor multiplicado por su probabilidad.",
    task: "Calcula la espera esperada en ms para [10,30,70] con probabilidades [0.5,0.25,0.25]",
  },
  ko: {
    name: "기댓값",
    meaning: "이산적인 결과에서 각 값에 해당 확률을 곱한 뒤 모두 더합니다.",
    task: "대기 시간 [10,30,70] ms의 확률이 각각 [0.5,0.25,0.25]일 때 대기 시간의 기댓값을 구해 줘",
  },
  fr: {
    name: "Espérance",
    meaning: "Pour des résultats discrets, on additionne chaque valeur multipliée par sa probabilité.",
    task: "Calcule l’espérance du temps d’attente en ms pour [10,30,70] de probabilités [0.5,0.25,0.25]",
  },
  tags: "Python R probability expectation weighted mean",
  related: ['conditional-probability', 'bayes-theorem', 'numerical-integration', 'monte-carlo-simulation'],
  demo: () => {
    const weights = [0.5, 0.25, 0.25]
    return [10, 30, 70].reduce((total, delay, index) => total + delay * weights[index], 0)
  },
  expected: 30,
} satisfies WordDefinition
