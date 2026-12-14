import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Corpus",
    meaning: "Collection of texts used for language modeling.",
    prompt: "Build a corpus manifest in {target} with source, license and token count. Quarantine records with missing permissions before training.",
    task: "allowed = [CC0] · documents = [1: CC0, 2: ?] → IDs",
  },
  zh: {
    name: "语料库",
    meaning: "用于语言建模的一组文本。",
    prompt: "用 {target} 给训练语料建清单，按来源列出许可和词元数。授权不清的文档先隔离，不进训练集。",
    task: "allowed = [CC0] · documents = [1: CC0, 2: ?] → IDs",
  },
  ja: {
    name: "コーパス",
    meaning: "言語モデル用のテキスト集合です。",
    prompt: "{target} で出典、許諾、トークン数を一覧にし、許諾不明の文書を学習前に分離してください。",
    task: "allowed = [CC0] · documents = [1: CC0, 2: ?] → IDs",
  },
  es: {
    name: "Corpus",
    meaning: "Colección de textos para modelado lingüístico.",
    prompt: "Registra origen, licencia y tokens en {target}. Aparta los textos sin permisos claros.",
    task: "allowed = [CC0] · documents = [1: CC0, 2: ?] → IDs",
  },
  ko: {
    name: "말뭉치",
    meaning: "언어 모델에 쓰는 텍스트 모음이에요.",
    prompt: "{target}로 출처, 허가, 토큰 수를 기록하고 권한이 불분명한 문서를 분리해 주세요.",
    task: "allowed = [CC0] · documents = [1: CC0, 2: ?] → IDs",
  },
  fr: {
    name: "Corpus",
    meaning: "Collection de textes pour la modélisation du langage.",
    prompt: "Inventorie sources, licences et tokens en {target}. Isole les documents aux droits inconnus.",
    task: "allowed = [CC0] · documents = [1: CC0, 2: ?] → IDs",
  },
  tags: "llm python 预训练 大模型 dataset source license 语料库",
  related: ['deduplication', 'data-mixture', 'bpe'],
  demo: () => {
    const docs = [{ id: 1, license: 'CC0' }, { id: 2, license: '' }]
    return docs.filter(doc => doc.license === 'CC0').map(doc => doc.id)
  },
  expected: [1],
} satisfies WordDefinition
