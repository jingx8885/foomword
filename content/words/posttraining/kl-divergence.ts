import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "KL Divergence",
    meaning: "A directional measure of how one probability distribution differs from another.",
    prompt: "Verify KL(policy ∥ reference) in {target}. Check identical distributions give zero and add an asymmetric example to catch reversed arguments.",
    task: "KL(P ∥ Q) · P = [0.75,0.25] · Q = [0.5,0.5] · nats",
  },
  zh: {
    name: "KL 散度",
    meaning: "衡量两个概率分布差异的有方向性的量。",
    prompt: "检查 {target} 里的 KL(当前策略 ∥ 参考策略) 有没有传反。先测两个分布相同应为零，再用一组交换顺序后结果不同的输入。",
    task: "KL(P ∥ Q) · P = [0.75,0.25] · Q = [0.5,0.5] · nats",
  },
  ja: {
    name: "KL ダイバージェンス",
    meaning: "二つの確率分布の差を方向付きで測ります。",
    prompt: "{target} の KL で同一分布が 0 になることと非対称な例で引数順を確認してください。",
    task: "KL(P ∥ Q) · P = [0.75,0.25] · Q = [0.5,0.5] · nats",
  },
  es: {
    name: "Divergencia KL",
    meaning: "Medida direccional de diferencia entre distribuciones.",
    prompt: "Verifica KL en {target} con distribuciones iguales y con un caso asimétrico que detecte argumentos invertidos.",
    task: "KL(P ∥ Q) · P = [0.75,0.25] · Q = [0.5,0.5] · nats",
  },
  ko: {
    name: "KL 발산",
    meaning: "두 확률 분포의 차이를 방향에 따라 측정해요.",
    prompt: "{target}의 KL이 같은 분포에서 0인지, 비대칭 예시에서 인자 순서가 맞는지 검사해 주세요.",
    task: "KL(P ∥ Q) · P = [0.75,0.25] · Q = [0.5,0.5] · nats",
  },
  fr: {
    name: "Divergence KL",
    meaning: "Mesure orientée de l’écart entre distributions.",
    prompt: "Teste en {target} la KL nulle sur deux distributions identiques et l’ordre des arguments sur un cas asymétrique.",
    task: "KL(P ∥ Q) · P = [0.75,0.25] · Q = [0.5,0.5] · nats",
  },
  tags: "llm python 后训练 大模型 kld relative entropy 相对熵",
  related: ['alignment', 'rlhf', 'dpo'],
  demo: () => {
    const policy = [0.75,0.25]
    const reference = [0.5,0.5]
    return Number(policy.reduce((sum,prob,index) => sum + prob*Math.log(prob/reference[index]),0).toFixed(4))
  },
  expected: 0.1308,
} satisfies WordDefinition
