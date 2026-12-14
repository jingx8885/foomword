import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "GRPO",
    meaning: "Group Relative Policy Optimization uses rewards relative to other samples for the same prompt.",
    prompt: "The {target} GRPO run produces NaN when every answer in a group gets the same reward. Handle zero variance, report the affected fraction and check advantages by prompt.",
    task: "group rewards = [[0,2],[4,4]] · population std · constant group → 0",
  },
  zh: {
    name: "组相对策略优化",
    meaning: "同一个问题采样多个回答，依据组内相对奖励来优化策略。",
    prompt: "{target} 的 GRPO 遇到一组回答全同分就出现 NaN。处理零方差，统计同分组比例，再按问题查看组内优势。",
    task: "group rewards = [[0,2],[4,4]] · population std · constant group → 0",
  },
  ja: {
    name: "グループ相対方策最適化",
    meaning: "同じ質問の回答群の相対報酬で方策を更新します。",
    prompt: "{target} の GRPO で等得点時の NaN を防ぎ、分散ゼロの割合と各群のアドバンテージを出してください。",
    task: "group rewards = [[0,2],[4,4]] · population std · constant group → 0",
  },
  es: {
    name: "Optimización relativa por grupos",
    meaning: "Compara recompensas de respuestas a la misma solicitud para actualizar la política.",
    prompt: "En {target} evita NaN en GRPO con varianza cero y muestra la fracción de grupos empatados y sus ventajas.",
    task: "group rewards = [[0,2],[4,4]] · population std · constant group → 0",
  },
  ko: {
    name: "그룹 상대 정책 최적화",
    meaning: "같은 질문에 대한 여러 답의 상대 보상으로 정책을 개선해요.",
    prompt: "{target} GRPO에서 동점 그룹의 NaN을 막고 영분산 그룹 비율과 이점을 출력해 주세요.",
    task: "group rewards = [[0,2],[4,4]] · population std · constant group → 0",
  },
  fr: {
    name: "Optimisation relative par groupe",
    meaning: "Utilise les récompenses relatives des réponses à la même demande.",
    prompt: "En {target} évite les NaN du GRPO en cas de variance nulle et indique la proportion de groupes à égalité et leurs avantages.",
    task: "group rewards = [[0,2],[4,4]] · population std · constant group → 0",
  },
  tags: "llm python 后训练 大模型 group relative policy optimization group reward 组相对策略优化",
  related: ['rollout', 'advantage', 'evaluation-benchmark'],
  demo: () => {
    const groups = [[0,2],[4,4]]
    return groups.map(scores => {
      const mean = scores.reduce((sum,value) => sum+value,0) / scores.length
      const std = Math.sqrt(scores.reduce((sum,value) => sum+(value-mean)**2,0)/scores.length)
      return scores.map(value => std ? (value-mean)/std : 0)
    })
  },
  expected: [[-1,1],[0,0]],
} satisfies WordDefinition
