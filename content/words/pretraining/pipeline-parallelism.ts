import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Pipeline Parallelism",
    meaning: "Split successive layers across stages and overlap different microbatches.",
    prompt: "Sketch the {target} forward schedule for three equal pipeline stages. Count idle slots and compare four versus eight microbatches.",
    task: "forward only · 3 stages × 4 microbatches · 1 tick/stage",
  },
  zh: {
    name: "流水线并行",
    meaning: "将连续层分到不同阶段，让多个小批次交错执行。",
    prompt: "帮我用 {target} 排一下三个等时阶段的前向流水线。数出空闲槽位，对比 4 个和 8 个微批次的空泡占比。",
    task: "forward only · 3 stages × 4 microbatches · 1 tick/stage",
  },
  ja: {
    name: "パイプライン並列",
    meaning: "層を段階に分け複数バッチを並行処理します。",
    prompt: "{target} で 3 段の順伝播を組み、4 と 8 マイクロバッチの空き枠率を比較してください。",
    task: "forward only · 3 stages × 4 microbatches · 1 tick/stage",
  },
  es: {
    name: "Paralelismo por etapas",
    meaning: "Distribuye capas y solapa microlotes en etapas sucesivas.",
    prompt: "Simula tres etapas iguales en {target} y compara huecos con cuatro y ocho microlotes.",
    task: "forward only · 3 stages × 4 microbatches · 1 tick/stage",
  },
  ko: {
    name: "파이프라인 병렬화",
    meaning: "연속 층을 단계로 나눠 여러 마이크로배치를 겹쳐 실행해요.",
    prompt: "{target}로 3단계 순전파를 구성하고 마이크로배치 4개와 8개의 유휴 비율을 비교해 주세요.",
    task: "forward only · 3 stages × 4 microbatches · 1 tick/stage",
  },
  fr: {
    name: "Parallélisme en pipeline",
    meaning: "Répartit les couches et chevauche les micro-lots.",
    prompt: "Simule trois étapes égales en {target} et compare les temps morts avec quatre et huit micro-lots.",
    task: "forward only · 3 stages × 4 microbatches · 1 tick/stage",
  },
  tags: "llm python 预训练 大模型 pp pipeline bubble stages 流水线并行",
  related: ['data-parallelism', 'gradient-accumulation', 'mixed-precision'],
  demo: () => {
    const stages = 3
    const batches = 4
    return { ticks: stages + batches - 1, idleSlots: stages * (stages - 1) }
  },
  expected: {ticks:6,idleSlots:6},
} satisfies WordDefinition
