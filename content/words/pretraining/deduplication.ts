import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Deduplication",
    meaning: "Remove duplicate samples to reduce repetition and leakage.",
    prompt: "Our {target} validation score looks too good. Normalize whitespace, detect duplicate documents across splits and keep validation examples out of training.",
    task: "[\"Sky \", \"sky\", \"SEA\"] → trim → lowercase → unique",
  },
  zh: {
    name: "去重",
    meaning: "移除重复样本，减少重复学习和数据泄漏。",
    prompt: "{target} 训练的验证分数高得可疑。统一空白字符后查训练集和验证集的重复文档，把验证集命中的内容从训练集移走。",
    task: "[\"Sky \", \"sky\", \"SEA\"] → trim → lowercase → unique",
  },
  ja: {
    name: "重複除去",
    meaning: "重複例を除きデータの混入を減らします。",
    prompt: "{target} で空白を正規化し検証文書と重複する訓練文書を除いてください。",
    task: "[\"Sky \", \"sky\", \"SEA\"] → trim → lowercase → unique",
  },
  es: {
    name: "Deduplicación",
    meaning: "Elimina repeticiones y reduce filtraciones entre conjuntos.",
    prompt: "Normaliza espacios en {target} y elimina del entrenamiento los documentos de validación repetidos.",
    task: "[\"Sky \", \"sky\", \"SEA\"] → trim → lowercase → unique",
  },
  ko: {
    name: "중복 제거",
    meaning: "중복 예시와 데이터 누출을 줄여요.",
    prompt: "{target}로 공백을 정규화하고 검증 문서와 중복된 훈련 자료를 제외해 주세요.",
    task: "[\"Sky \", \"sky\", \"SEA\"] → trim → lowercase → unique",
  },
  fr: {
    name: "Déduplication",
    meaning: "Élimine les répétitions et limite les fuites entre jeux.",
    prompt: "Normalise les espaces en {target} puis retire de l’entraînement les doublons de la validation.",
    task: "[\"Sky \", \"sky\", \"SEA\"] → trim → lowercase → unique",
  },
  tags: "llm python 预训练 大模型 dedup leakage 去重",
  related: ['corpus', 'data-mixture', 'bpe'],
  demo: () => {
    const rows = ['Sky ', 'sky', 'SEA']
    return [...new Set(rows.map(row => row.trim().toLowerCase()))]
  },
  expected: ['sky','sea'],
} satisfies WordDefinition
