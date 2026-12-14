import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Direct Preference Optimization (DPO)",
    meaning: "Optimizes preferred versus rejected log probabilities relative to a reference policy.",
    prompt: "Check the sign of our {target} DPO objective. With reference scores fixed, increasing the chosen log probability must lower the loss. Add a swapped-pair test.",
    task: "log π = [−2,−4] · log ref = [−3,−4] · β = 0.5 → DPO loss",
  },
  zh: {
    name: "直接偏好优化",
    meaning: "相对参考策略，直接优化优选与非优选回答之间的对数概率差。",
    prompt: "帮我核对 {target} 里的 DPO 损失符号。固定参考模型分数，提高 chosen 的对数概率时损失应该下降，再加一组交换偏好顺序的测试。",
    task: "log π = [−2,−4] · log ref = [−3,−4] · β = 0.5 → DPO loss",
  },
  ja: {
    name: "直接選好最適化",
    meaning: "参照方策に対する回答の対数確率差を最適化します。",
    prompt: "{target} で参照を固定し、選好側の確率を上げると DPO 損失が下がるか、逆順でも確認してください。",
    task: "log π = [−2,−4] · log ref = [−3,−4] · β = 0.5 → DPO loss",
  },
  es: {
    name: "Optimización directa de preferencias",
    meaning: "Optimiza la diferencia de log-probabilidades respecto a una política de referencia.",
    prompt: "Comprueba el signo de DPO en {target}. Sube la probabilidad preferida con referencia fija y prueba el par invertido.",
    task: "log π = [−2,−4] · log ref = [−3,−4] · β = 0.5 → DPO loss",
  },
  ko: {
    name: "직접 선호 최적화",
    meaning: "참조 정책 대비 답변 로그 확률 차이를 최적화해요.",
    prompt: "{target} DPO에서 참조를 고정하고 선호 확률을 높이면 손실이 줄어드는지, 순서를 바꾸면 어떤지 검사해 주세요.",
    task: "log π = [−2,−4] · log ref = [−3,−4] · β = 0.5 → DPO loss",
  },
  fr: {
    name: "Optimisation directe des préférences",
    meaning: "Optimise l’écart des log-probabilités par rapport à la référence.",
    prompt: "Vérifie le signe DPO en {target} à référence fixe en augmentant la réponse préférée puis en inversant la paire.",
    task: "log π = [−2,−4] · log ref = [−3,−4] · β = 0.5 → DPO loss",
  },
  tags: "llm python 后训练 大模型 direct preference optimization sigmoid beta 直接偏好优化",
  related: ['alignment', 'rlhf', 'reference-model'],
  demo: () => {
    const policyGap = -2 - (-4)
    const referenceGap = -3 - (-4)
    return Number(Math.log1p(Math.exp(-0.5 * (policyGap-referenceGap))).toFixed(4))
  },
  expected: 0.4741,
} satisfies WordDefinition
