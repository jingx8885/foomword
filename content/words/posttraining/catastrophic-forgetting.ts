import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Catastrophic Forgetting",
    meaning: "Learning a new task can cause a large drop in previously acquired abilities.",
    prompt: "The {target} model improved on support tickets but lost math accuracy. Compare old and new task scores with the base checkpoint and flag drops over five percentage points.",
    task: "before = [90,85,60]% · after = [68,84,88]% → Δ pp",
  },
  zh: {
    name: "灾难性遗忘",
    meaning: "模型学会新任务后，原有能力出现显著退化。",
    prompt: "{target} 模型做客服更准了，数学题却错得更多。对比基座和新模型在新旧任务上的得分，下降超过 5 个百分点的单独标出来。",
    task: "before = [90,85,60]% · after = [68,84,88]% → Δ pp",
  },
  ja: {
    name: "破滅的忘却",
    meaning: "新しい学習で以前の能力が大きく低下する現象です。",
    prompt: "{target} で元モデルと新旧タスクを比較し、5 ポイントを超える低下を報告してください。",
    task: "before = [90,85,60]% · after = [68,84,88]% → Δ pp",
  },
  es: {
    name: "Olvido catastrófico",
    meaning: "Pérdida importante de capacidades previas al aprender tareas nuevas.",
    prompt: "Compara en {target} tareas antiguas y nuevas con el modelo base y marca pérdidas superiores a cinco puntos.",
    task: "before = [90,85,60]% · after = [68,84,88]% → Δ pp",
  },
  ko: {
    name: "파국적 망각",
    meaning: "새 과제를 배우며 기존 능력이 크게 떨어지는 현상이에요.",
    prompt: "{target}로 기존 및 새 작업을 베이스와 비교하고 5%p 넘게 하락한 항목을 표시해 주세요.",
    task: "before = [90,85,60]% · after = [68,84,88]% → Δ pp",
  },
  fr: {
    name: "Oubli catastrophique",
    meaning: "Perte importante de compétences antérieures lors d’un nouvel apprentissage.",
    prompt: "Compare en {target} les tâches anciennes et nouvelles à la base et relève les baisses de plus de cinq points.",
    task: "before = [90,85,60]% · after = [68,84,88]% → Δ pp",
  },
  tags: "llm python 后训练 大模型 regression retention replay 灾难性遗忘",
  related: ['grpo', 'rollout', 'advantage'],
  demo: () => {
    const before = [90,85,60]
    const after = [68,84,88]
    return before.map((score,index) => after[index]-score)
  },
  expected: [-22,-1,28],
} satisfies WordDefinition
