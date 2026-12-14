import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Alignment",
    meaning: "Shape model behavior to match intended goals and preferences.",
    prompt: "In the {target} eval suite, require correct content and adherence to requested format. Report both metrics separately so one cannot hide a regression in the other.",
    task: "(correct, format) = [(1,1),(1,0),(0,1),(1,1)] → both pass",
  },
  zh: {
    name: "对齐",
    meaning: "让模型行为更符合预期目标和人类偏好。",
    prompt: "给 {target} 评测集同时加内容正确、遵守格式两项检查。两项都过才算成功，还要分项显示，避免一项提升掩盖另一项退化。",
    task: "(correct, format) = [(1,1),(1,0),(0,1),(1,1)] → both pass",
  },
  ja: {
    name: "アラインメント",
    meaning: "モデルの振る舞いを目的や選好に合わせます。",
    prompt: "{target} で内容と形式の両方を評価し、個別の結果と同時合格率を示してください。",
    task: "(correct, format) = [(1,1),(1,0),(0,1),(1,1)] → both pass",
  },
  es: {
    name: "Alineación",
    meaning: "Adapta el comportamiento a objetivos y preferencias.",
    prompt: "Exige contenido y formato correctos en {target} e informa resultados separados y conjuntos.",
    task: "(correct, format) = [(1,1),(1,0),(0,1),(1,1)] → both pass",
  },
  ko: {
    name: "정렬",
    meaning: "모델 행동을 의도한 목표와 선호에 맞춰요.",
    prompt: "{target}에서 내용과 형식을 모두 검사해 각 통과율과 동시 통과율을 보여 주세요.",
    task: "(correct, format) = [(1,1),(1,0),(0,1),(1,1)] → both pass",
  },
  fr: {
    name: "Alignement",
    meaning: "Adapte le comportement aux objectifs et préférences.",
    prompt: "Teste en {target} contenu et format puis indique les taux séparés et conjoints.",
    task: "(correct, format) = [(1,1),(1,0),(0,1),(1,1)] → both pass",
  },
  tags: "llm python 后训练 大模型 behavior preference human intent 对齐",
  related: ['rlhf', 'dpo', 'reference-model'],
  demo: () => {
    const checks = [[true,true],[true,false],[false,true],[true,true]]
    return checks.filter(([correct,format]) => correct && format).length / checks.length
  },
  expected: 0.5,
} satisfies WordDefinition
