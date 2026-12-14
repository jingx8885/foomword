import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Direct Preference Optimization (DPO)",
    meaning: "Optimizes preferred versus rejected log probabilities relative to a reference policy.",
    prompt: "Check the sign of our {target} DPO objective. With reference scores fixed, increasing the chosen log probability must lower the loss. Add a swapped-pair test.",
    task: "log π = [−2,−4] · log ref = [−3,−4] · β = 0.5. Compare baseline, chosen score −1, and the original pair reversed. Round losses to four decimals.",
  },
  zh: {
    name: "直接偏好优化",
    meaning: "相对参考策略，直接优化优选与非优选回答之间的对数概率差。",
    prompt: "帮我核对 {target} 里的 DPO 损失符号。固定参考模型分数，提高 chosen 的对数概率时损失应该下降，再加一组交换偏好顺序的测试。",
    task: "log π = [−2,−4] · log ref = [−3,−4] · β = 0.5. 分别算原始损失、首选分数改成 −1 后的损失、原始两条回答交换顺序后的损失，保留四位小数。",
  },
  ja: {
    name: "直接選好最適化",
    meaning: "参照方策に対する回答の対数確率差を最適化します。",
    prompt: "{target} で参照を固定し、選好側の確率を上げると DPO 損失が下がるか、逆順でも確認してください。",
    task: "log π = [−2,−4] · log ref = [−3,−4] · β = 0.5. 元のペア、選好側を −1 に変更した場合、元のペアを逆にした場合の損失を小数第 4 位まで求める。",
  },
  es: {
    name: "Optimización directa de preferencias",
    meaning: "Optimiza la diferencia de log-probabilidades respecto a una política de referencia.",
    prompt: "Comprueba el signo de DPO en {target}. Sube la probabilidad preferida con referencia fija y prueba el par invertido.",
    task: "log π = [−2,−4] · log ref = [−3,−4] · β = 0.5. Calcula la pérdida inicial, con el elegido a −1 y con el par original invertido. Usa cuatro decimales.",
  },
  ko: {
    name: "직접 선호 최적화",
    meaning: "참조 정책 대비 답변 로그 확률 차이를 최적화해요.",
    prompt: "{target} DPO에서 참조를 고정하고 선호 확률을 높이면 손실이 줄어드는지, 순서를 바꾸면 어떤지 검사해 주세요.",
    task: "log π = [−2,−4] · log ref = [−3,−4] · β = 0.5. 기본값, 선호 점수 −1, 원래 쌍 반전의 손실을 각각 소수점 넷째 자리까지 계산하세요.",
  },
  fr: {
    name: "Optimisation directe des préférences",
    meaning: "Optimise l’écart des log-probabilités par rapport à la référence.",
    prompt: "Vérifie le signe DPO en {target} à référence fixe en augmentant la réponse préférée puis en inversant la paire.",
    task: "log π = [−2,−4] · log ref = [−3,−4] · β = 0.5. Calcule les pertes initiale, avec score préféré −1 et avec paire initiale inversée. Arrondis à quatre décimales.",
  },
  tags: "llm python 后训练 大模型 direct preference optimization sigmoid beta 直接偏好优化",
  related: ['alignment', 'rlhf', 'reference-model'],
  demo: () => {
    const loss = (policyGap: number, referenceGap: number) =>
      Number(Math.log1p(Math.exp(-0.5 * (policyGap - referenceGap))).toFixed(4))
    const policyGap = -2 - (-4)
    const referenceGap = -3 - (-4)
    return {
      baseline: loss(policyGap, referenceGap),
      improved: loss(-1 - (-4), referenceGap),
      swapped: loss(-policyGap, -referenceGap),
    }
  },
  expected: { baseline: 0.4741, improved: 0.3133, swapped: 0.9741 },
  effect: [
    'Raising the chosen score lowers loss from {baseline} to {improved}. Reversing the original pair raises it to {swapped}.',
    '提高首选回答的分数，损失从 {baseline} 降到 {improved}；反过来交换原始偏好，损失升到 {swapped}。',
    '選好側のスコアを上げると損失は {baseline} から {improved} に下がり、元のペアを逆にすると {swapped} に上がります。',
    'Subir la puntuación preferida baja la pérdida de {baseline} a {improved}. Invertir el par original la sube a {swapped}.',
    '선호 점수를 높이면 손실이 {baseline}에서 {improved}로 줄고, 원래 쌍을 뒤집으면 {swapped}로 늘어납니다.',
    'Augmenter le score préféré réduit la perte de {baseline} à {improved}. Inverser la paire initiale la porte à {swapped}.',
  ],
} satisfies WordDefinition
