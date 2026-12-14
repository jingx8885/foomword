import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 3,
  order: 25,
  en: {
    name: "Expected Value",
    meaning: "For discrete outcomes, add each possible value multiplied by its probability.",
    prompt: "Would adding a regional cache reduce our average wait? In {target}, compute the expected latency for each routing plan using its hit and miss rates, and reject probabilities that don’t sum to one.",
    task: "Estimate the expected wait in ms for delays [10,30,70] with probabilities [0.5,0.25,0.25]",
  },
  zh: {
    name: "期望值",
    meaning: "对于离散结果，将每个可能值乘以对应概率后求和。",
    prompt: "加一层区域缓存能省多少等待时间？用 {target} 按各方案的命中率和未命中率算延迟期望值，概率总和不对时提示我检查配置。",
    task: "等待时间为 [10,30,70] 毫秒，对应概率为 [0.5,0.25,0.25]，求等待时间的期望",
  },
  ja: {
    name: "期待値",
    meaning: "離散的な結果では各値にその確率を掛け、全て足し合わせます。",
    prompt: "地域キャッシュでどれだけ待ち時間が減りますか。{target} で各案のヒット率とミス率から遅延の期待値を計算し、確率の合計も検査してください。",
    task: "待ち時間 [10,30,70] ms の確率が順に [0.5,0.25,0.25] のとき、待ち時間の期待値を求めて",
  },
  es: {
    name: "Valor esperado",
    meaning: "Para resultados discretos, suma cada valor multiplicado por su probabilidad.",
    prompt: "¿Cuánto ahorraríamos con una caché regional? Calcula en {target} la latencia esperada de cada ruta según aciertos y fallos, y valida que las probabilidades sumen uno.",
    task: "Calcula la espera esperada en ms para [10,30,70] con probabilidades [0.5,0.25,0.25]",
  },
  ko: {
    name: "기댓값",
    meaning: "이산적인 결과에서 각 값에 해당 확률을 곱한 뒤 모두 더합니다.",
    prompt: "지역 캐시를 추가하면 얼마나 빨라질까요? {target}로 각 경로의 적중률과 미스율을 반영해 지연 기댓값을 계산하고 확률의 합이 1인지 검증해 주세요.",
    task: "대기 시간 [10,30,70] ms의 확률이 각각 [0.5,0.25,0.25]일 때 대기 시간의 기댓값을 구해 줘",
  },
  fr: {
    name: "Espérance",
    meaning: "Pour des résultats discrets, on additionne chaque valeur multipliée par sa probabilité.",
    prompt: "Que gagnerait-on avec un cache régional ? Calcule en {target} l’espérance de latence de chaque scénario selon les taux de succès et d’échec et vérifie la somme des probabilités.",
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
