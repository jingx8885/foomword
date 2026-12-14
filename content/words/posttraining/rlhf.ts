import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "RLHF",
    meaning: "Reinforcement learning that uses human feedback to shape a policy.",
    prompt: "Our {target} RLHF run reports rising reward but worse evaluations. Log raw reward, KL penalty and adjusted reward separately per rollout.",
    task: "reward = [1,2] · KL = [0.5,1] · reward − 0.2 × KL",
  },
  zh: {
    name: "人类反馈强化学习",
    meaning: "通过人类反馈形成奖励信号，再用强化学习优化策略。",
    prompt: "{target} 的 RLHF 训练奖励在升，人工评测却在降。按每条生成记录拆开原始奖励、KL 惩罚和最终奖励。",
    task: "reward = [1,2] · KL = [0.5,1] · reward − 0.2 × KL",
  },
  ja: {
    name: "人間のフィードバックによる強化学習",
    meaning: "人の評価を利用して方策を改善します。",
    prompt: "{target} の RLHF で生報酬、KL 罰則、調整後報酬を生成ごとに分けてください。",
    task: "reward = [1,2] · KL = [0.5,1] · reward − 0.2 × KL",
  },
  es: {
    name: "Aprendizaje por refuerzo con opinión humana",
    meaning: "Usa opiniones humanas para optimizar la política.",
    prompt: "Registra en {target} recompensa bruta, penalización KL y recompensa ajustada por generación RLHF.",
    task: "reward = [1,2] · KL = [0.5,1] · reward − 0.2 × KL",
  },
  ko: {
    name: "인간 피드백 강화학습",
    meaning: "사람의 평가로 정책을 개선하는 강화학습이에요.",
    prompt: "{target} RLHF의 원 보상, KL 페널티, 조정 보상을 생성별로 기록해 주세요.",
    task: "reward = [1,2] · KL = [0.5,1] · reward − 0.2 × KL",
  },
  fr: {
    name: "Renforcement par retour humain",
    meaning: "Optimise la politique à partir de retours humains.",
    prompt: "Détaille en {target} récompense brute, pénalité KL et récompense finale par génération RLHF.",
    task: "reward = [1,2] · KL = [0.5,1] · reward − 0.2 × KL",
  },
  tags: "llm python 后训练 大模型 reinforcement learning human feedback ppo 人类反馈",
  related: ['alignment', 'dpo', 'reference-model'],
  demo: () => {
    const rewards = [1,2]
    const kl = [0.5,1]
    return rewards.map((reward,index) => reward - 0.2 * kl[index])
  },
  expected: [0.9,1.8],
} satisfies WordDefinition
