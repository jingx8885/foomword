import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Advantage",
    meaning: "An estimate of how much better an action was than a baseline.",
    prompt: "Check the sign of advantages in {target}. Subtract each prompt’s mean reward, flag below-average samples with positive advantage and keep groups isolated.",
    task: "rewards = [1,3,5] · advantage = reward − mean",
  },
  zh: {
    name: "优势值",
    meaning: "估计某次选择比参考基准好多少。",
    prompt: "帮我核对 {target} 的优势值符号。每个问题单独减去组内平均奖励，查出低于平均分却得到正优势的样本，别跨组计算。",
    task: "rewards = [1,3,5] · advantage = reward − mean",
  },
  ja: {
    name: "アドバンテージ",
    meaning: "基準に比べた行動の良さの推定値です。",
    prompt: "{target} で質問別の平均報酬を引き、平均以下なのに正の値になる例を探してください。",
    task: "rewards = [1,3,5] · advantage = reward − mean",
  },
  es: {
    name: "Ventaja",
    meaning: "Estima la mejora de una acción sobre una referencia.",
    prompt: "Resta en {target} la recompensa media por pregunta y detecta ventajas positivas en respuestas inferiores a la media.",
    task: "rewards = [1,3,5] · advantage = reward − mean",
  },
  ko: {
    name: "이점",
    meaning: "기준보다 행동이 얼마나 나은지 추정한 값이에요.",
    prompt: "{target}로 질문별 평균을 빼고 평균 미만인데 양수인 이점을 찾아 주세요.",
    task: "rewards = [1,3,5] · advantage = reward − mean",
  },
  fr: {
    name: "Avantage",
    meaning: "Estime le gain d’une action par rapport à une base.",
    prompt: "Soustrais en {target} la moyenne par question et repère les avantages positifs sous la moyenne.",
    task: "rewards = [1,3,5] · advantage = reward − mean",
  },
  tags: "llm python 后训练 大模型 baseline reward advantage estimate 优势值",
  related: ['grpo', 'rollout', 'evaluation-benchmark'],
  demo: () => {
    const rewards = [1,3,5]
    const baseline = rewards.reduce((sum,value) => sum+value,0) / rewards.length
    return rewards.map(value => value-baseline)
  },
  expected: [-2,0,2],
} satisfies WordDefinition
