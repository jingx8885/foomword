import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Data Quality",
    meaning: "How accurate, consistent and useful training examples are.",
    prompt: "Audit the {target} instruction export for empty replies, duplicates and conflicting labels. Route ambiguous pairs to review rather than dropping them silently.",
    task: "[\"yes\", \" \", \"yes\", \"no\"] → trim → nonempty → unique",
  },
  zh: {
    name: "数据质量",
    meaning: "训练样本在正确性、一致性和可用性上的表现。",
    prompt: "用 {target} 扫一遍导出的指令数据，统计空回答、重复样本和相互矛盾的标注。有争议的送审，别直接删。",
    task: "[\"yes\", \" \", \"yes\", \"no\"] → trim → nonempty → unique",
  },
  ja: {
    name: "データ品質",
    meaning: "例の正確さ、一貫性、有用性です。",
    prompt: "{target} で空回答、重複、矛盾を集計し曖昧な組は確認に回してください。",
    task: "[\"yes\", \" \", \"yes\", \"no\"] → trim → nonempty → unique",
  },
  es: {
    name: "Calidad de datos",
    meaning: "Exactitud, coherencia y utilidad de las muestras.",
    prompt: "Detecta vacíos, duplicados y contradicciones en {target} y manda los casos dudosos a revisión.",
    task: "[\"yes\", \" \", \"yes\", \"no\"] → trim → nonempty → unique",
  },
  ko: {
    name: "데이터 품질",
    meaning: "학습 예시의 정확성, 일관성, 유용성이에요.",
    prompt: "{target}로 빈 답, 중복, 모순을 집계하고 애매한 샘플은 검토로 보내 주세요.",
    task: "[\"yes\", \" \", \"yes\", \"no\"] → trim → nonempty → unique",
  },
  fr: {
    name: "Qualité des données",
    meaning: "Exactitude, cohérence et utilité des exemples.",
    prompt: "Détecte les vides, doublons et contradictions en {target} et soumets les cas ambigus à révision.",
    task: "[\"yes\", \" \", \"yes\", \"no\"] → trim → nonempty → unique",
  },
  tags: "llm python 后训练 大模型 filter review labels 数据质量",
  related: ['instruction-tuning', 'instruction-dataset', 'response-format'],
  demo: () => {
    const examples = ['yes',' ','yes','no']
    return [...new Set(examples.map(text => text.trim()).filter(Boolean))]
  },
  expected: ['yes','no'],
} satisfies WordDefinition
