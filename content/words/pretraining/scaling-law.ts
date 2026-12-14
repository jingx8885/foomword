import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Scaling Law",
    meaning: "An empirical relation between model quality and resources such as data or compute.",
    prompt: "Fit a power law to the small {target} training runs. Hold out the largest run, report prediction error and label extrapolations as estimates.",
    task: "toy fit · L(C) = 1 + 2C⁻⁰·⁵ · C = [1,4,16]",
  },
  zh: {
    name: "缩放定律",
    meaning: "描述数据量、计算量等资源与模型表现之间关系的经验规律。",
    prompt: "用 {target} 根据几次小规模实验拟合幂律。留出最大的一次检验预测误差，外推的损失明确标成估计值。",
    task: "toy fit · L(C) = 1 + 2C⁻⁰·⁵ · C = [1,4,16]",
  },
  ja: {
    name: "スケーリング則",
    meaning: "計算量などと性能の経験的な関係です。",
    prompt: "{target} で小規模実験にべき法則を当てはめ、最大の実験で予測誤差を測ってください。",
    task: "toy fit · L(C) = 1 + 2C⁻⁰·⁵ · C = [1,4,16]",
  },
  es: {
    name: "Ley de escalado",
    meaning: "Relación empírica entre recursos y calidad.",
    prompt: "Ajusta una ley potencial en {target} y reserva la ejecución mayor para estimar el error de predicción.",
    task: "toy fit · L(C) = 1 + 2C⁻⁰·⁵ · C = [1,4,16]",
  },
  ko: {
    name: "스케일링 법칙",
    meaning: "연산량 등 자원과 성능의 경험적 관계예요.",
    prompt: "{target}로 소규모 실험에 거듭제곱 법칙을 맞추고 가장 큰 실험에서 오차를 확인해 주세요.",
    task: "toy fit · L(C) = 1 + 2C⁻⁰·⁵ · C = [1,4,16]",
  },
  fr: {
    name: "Loi d’échelle",
    meaning: "Relation empirique entre ressources et qualité.",
    prompt: "Ajuste une loi de puissance en {target} et garde le plus grand essai pour mesurer l’erreur.",
    task: "toy fit · L(C) = 1 + 2C⁻⁰·⁵ · C = [1,4,16]",
  },
  tags: "llm python 预训练 大模型 compute power law scaling 缩放定律",
  related: ['checkpoint', 'validation-loss', 'perplexity'],
  demo: () => {
    return [1,4,16].map(compute => 1 + 2 * compute ** -0.5)
  },
  expected: [3,2,1.5],
} satisfies WordDefinition
