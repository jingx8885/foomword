import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "PRD",
    meaning: "A product requirements document states the problem, scope and success criteria.",
    prompt: "Draft a one-page PRD for autosave in our {target} editor. Cover offline edits, conflict handling and how we’ll measure lost work.",
    task: "Find empty sections in a draft with a goal, scope and no metrics.",
  },
  zh: {
    name: "产品需求文档",
    meaning: "PRD 写清为谁解决什么问题、做哪些功能、怎样算达标。",
    prompt: "给现有的 {target} 编辑器加自动保存，先帮我写一页 PRD。断网、多人修改冲突怎么处理？上线后怎么衡量丢稿有没有减少？",
    task: "检查草稿里的目标、范围和指标，找出空着的部分。",
  },
  ja: {
    name: "製品要件書",
    meaning: "解決する課題、対象範囲、成功条件をまとめた文書です。",
    prompt: "{target} エディタの自動保存機能の PRD を 1 ページでまとめ、オフライン編集、競合、消失件数の測定を扱ってください。",
    task: "目的、範囲、指標のうち空の項目を抽出します。",
  },
  es: {
    name: "Documento de requisitos",
    meaning: "Un PRD describe el problema, el alcance y el criterio de éxito.",
    prompt: "Redacta un PRD de una página para el autoguardado del editor en {target}. Incluye trabajo sin conexión, conflictos y cómo medir pérdidas.",
    task: "Detecta secciones vacías entre objetivo, alcance e indicadores.",
  },
  ko: {
    name: "제품 요구사항 문서",
    meaning: "제품이 해결할 문제와 범위, 성공 기준을 정리한 문서예요.",
    prompt: "{target} 편집기의 자동 저장 PRD를 한 장으로 작성해 주세요. 오프라인 편집과 충돌 처리, 유실 건수 측정도 포함해 주세요.",
    task: "목표, 범위, 지표 중 비어 있는 항목을 찾습니다.",
  },
  fr: {
    name: "Document des exigences produit",
    meaning: "Le PRD décrit le problème, le périmètre et les critères de réussite.",
    prompt: "Rédige un PRD d’une page pour la sauvegarde automatique de l’éditeur en {target}. Couvre le hors-ligne, les conflits et la mesure des pertes.",
    task: "Repère les sections vides parmi objectif, périmètre et indicateurs.",
  },
  tags: "product requirements document spec scope 产品需求文档 PRD",
  related: ['user-story', 'acceptance-criteria', 'user-flow'],
  demo: () => {
    const spec = { goal: 'Save drafts', scope: ['autosave'], metrics: [] }
    return Object.entries(spec).filter(([, value]) => !value.length).map(([key]) => key)
  },
  expected: ['metrics'],
} satisfies WordDefinition
