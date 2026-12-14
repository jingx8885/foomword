import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "MVP",
    meaning: "The smallest usable release that tests a product assumption.",
    prompt: "We have a week to see if writers trust autosave. Scope an MVP for the {target} editor, list what can wait and define a recovery metric.",
    task: "Keep required save and restore features and defer themes.",
  },
  zh: {
    name: "最小可行产品",
    meaning: "用能交付的最小功能组合验证一个产品假设。",
    prompt: "只有一周时间验证作者敢不敢依赖自动保存。帮我给 {target} 编辑器划定 MVP 范围，列出可以推迟的功能和衡量恢复成功率的方法。",
    task: "只保留必需的保存和恢复功能，推迟主题功能。",
  },
  ja: {
    name: "実用最小限の製品",
    meaning: "仮説を検証できる最小限の実用版です。",
    prompt: "1 週間で {target} エディタの自動保存を検証したいです。MVP の範囲、後回しにする機能、復元率の測り方を決めてください。",
    task: "必須の保存と復元だけを残します。",
  },
  es: {
    name: "Producto mínimo viable",
    meaning: "La versión mínima utilizable que permite comprobar una hipótesis.",
    prompt: "Tenemos una semana para validar el autoguardado en {target}. Define el MVP del editor, lo aplazable y una métrica de recuperación.",
    task: "Conserva guardar y restaurar y aplaza los temas.",
  },
  ko: {
    name: "최소 기능 제품",
    meaning: "가설을 확인할 수 있는 최소한의 사용 가능한 제품이에요.",
    prompt: "일주일 안에 {target} 편집기의 자동 저장을 검증하려고 해요. MVP 범위와 미룰 기능, 복구 지표를 정해 주세요.",
    task: "저장과 복구만 남기고 테마는 미룹니다.",
  },
  fr: {
    name: "Produit minimum viable",
    meaning: "La plus petite version utilisable qui teste une hypothèse.",
    prompt: "On a une semaine pour valider la sauvegarde automatique en {target}. Délimite le MVP, les fonctions à reporter et un indicateur de restauration.",
    task: "Garde l’enregistrement et la restauration et reporte les thèmes.",
  },
  tags: "minimum viable product scope prototype 最小可行产品",
  related: ['prd', 'user-story', 'acceptance-criteria'],
  deliverable: [
    "Week one: autosave locally and restore on reopen. Defer themes and cloud history. Recovery rate = successful restores / attempted restores. Ask writers if they still save manually.",
    "第一周只做本地自动保存和重开恢复，暂缓主题与云端历史。恢复成功率 = 成功恢复次数 ÷ 尝试恢复次数。再问作者是否还会习惯性手动保存。",
    "初週は自動保存と再起動時の復元のみ。テーマとクラウド履歴は延期。復元成功率＝成功数÷試行数。手動保存を続けるか執筆者に確認。",
    "Semana 1: guardado local y recuperación. Posponer temas e historial remoto. Tasa = recuperaciones correctas / intentos. Preguntar si aún guardan manualmente.",
    "첫 주는 로컬 자동 저장과 재실행 복구만 제공. 테마와 클라우드 기록은 연기. 복구 성공률 = 성공 횟수 / 시도 횟수. 수동 저장 여부도 확인.",
    "Semaine 1 : sauvegarde locale et restauration. Reporter les thèmes et l’historique distant. Taux = restaurations réussies / tentatives. Demander si les auteurs enregistrent encore manuellement.",
  ],
  effect: [
    "Save and restore stay in scope. Themes can wait.",
    "首版保留保存和恢复，主题功能可以推迟。",
    "保存と復元を残し、テーマは延期します。",
    "Guardar y restaurar primero. Los temas esperan.",
    "저장과 복원은 유지하고 테마는 미룹니다.",
    "Sauvegarde et restauration d’abord. Les thèmes attendront.",
  ],
  demo: () => {
    const features = [{ name: 'save', required: true }, { name: 'restore', required: true }, { name: 'themes', required: false }]
    return features.filter(item => item.required).map(item => item.name)
  },
  expected: ['save','restore'],
} satisfies WordDefinition
