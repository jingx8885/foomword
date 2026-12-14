import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "PRD",
    meaning: "A product requirements document states the problem, scope and success criteria.",
    prompt: "Draft a one-page PRD for autosave in our {target} editor. Cover offline edits, conflict handling and how we’ll measure lost work.",
    task: "goal = Save drafts · scope = [autosave] · metrics = [] · Find empty sections in a draft with a goal, scope and no metrics.",
  },
  zh: {
    name: "产品需求文档",
    meaning: "PRD 写清为谁解决什么问题、做哪些功能、怎样算达标。",
    prompt: "给现有的 {target} 编辑器加自动保存，先帮我写一页 PRD。断网、多人修改冲突怎么处理？上线后怎么衡量丢稿有没有减少？",
    task: "goal = Save drafts · scope = [autosave] · metrics = [] · 检查草稿里的目标、范围和指标，找出空着的部分。",
  },
  ja: {
    name: "製品要件書",
    meaning: "解決する課題、対象範囲、成功条件をまとめた文書です。",
    prompt: "{target} エディタの自動保存機能の PRD を 1 ページでまとめ、オフライン編集、競合、消失件数の測定を扱ってください。",
    task: "goal = Save drafts · scope = [autosave] · metrics = [] · 目的、範囲、指標のうち空の項目を抽出します。",
  },
  es: {
    name: "Documento de requisitos",
    meaning: "Un PRD describe el problema, el alcance y el criterio de éxito.",
    prompt: "Redacta un PRD de una página para el autoguardado del editor en {target}. Incluye trabajo sin conexión, conflictos y cómo medir pérdidas.",
    task: "goal = Save drafts · scope = [autosave] · metrics = [] · Detecta secciones vacías entre objetivo, alcance e indicadores.",
  },
  ko: {
    name: "제품 요구사항 문서",
    meaning: "제품이 해결할 문제와 범위, 성공 기준을 정리한 문서예요.",
    prompt: "{target} 편집기의 자동 저장 PRD를 한 장으로 작성해 주세요. 오프라인 편집과 충돌 처리, 유실 건수 측정도 포함해 주세요.",
    task: "goal = Save drafts · scope = [autosave] · metrics = [] · 목표, 범위, 지표 중 비어 있는 항목을 찾습니다.",
  },
  fr: {
    name: "Document des exigences produit",
    meaning: "Le PRD décrit le problème, le périmètre et les critères de réussite.",
    prompt: "Rédige un PRD d’une page pour la sauvegarde automatique de l’éditeur en {target}. Couvre le hors-ligne, les conflits et la mesure des pertes.",
    task: "goal = Save drafts · scope = [autosave] · metrics = [] · Repère les sections vides parmi objectif, périmètre et indicateurs.",
  },
  tags: "product requirements document spec scope 产品需求文档 PRD",
  related: ['user-story', 'acceptance-criteria', 'user-flow'],
  deliverable: [
    "Goal: recover the latest draft after a crash.\nScope: save locally after 2 s idle, sync on reconnect, keep both versions on conflict.\nMetric: compare lost drafts per 1,000 editing sessions before and after release.",
    "目标：编辑器意外关闭后能找回最近的草稿。\n范围：停笔 2 秒保存到本地，联网后同步；发现版本冲突就保留两份，让作者选择。\n指标：对比上线前后每千次编辑会话的丢稿次数。",
    "目標：異常終了後に直近の下書きを復元する。\n範囲：入力停止 2 秒でローカル保存。再接続で同期し、競合時は両方を残す。\n指標：編集 1,000 回当たりの消失件数を公開前後で比較。",
    "Objetivo: recuperar el último borrador tras un cierre.\nAlcance: guardar localmente tras 2 s, sincronizar al reconectar y conservar ambas versiones en conflicto.\nIndicador: pérdidas por 1.000 sesiones antes y después.",
    "목표: 비정상 종료 후 최신 초안 복구.\n범위: 입력 중단 2초 후 로컬 저장, 재연결 시 동기화, 충돌 시 두 버전 유지.\n지표: 출시 전후 편집 세션 1,000회당 초안 유실 건수 비교.",
    "Objectif : récupérer le dernier brouillon après un arrêt.\nPérimètre : sauvegarde locale après 2 s, synchronisation au retour du réseau, conservation des deux versions en cas de conflit.\nMesure : pertes pour 1 000 sessions avant et après livraison.",
  ],
  effect: [
    "The draft has a goal and scope but no success metric.",
    "草稿写了目标和范围，还缺一个衡量成效的指标。",
    "目標と範囲はありますが、成功指標がありません。",
    "Hay objetivo y alcance, pero falta la métrica.",
    "목표와 범위는 있지만 성공 지표가 없습니다.",
    "Objectif et périmètre présents, indicateur manquant.",
  ],
  demo: () => {
    const spec = { goal: 'Save drafts', scope: ['autosave'], metrics: [] }
    return Object.entries(spec).filter(([, value]) => !value.length).map(([key]) => key)
  },
  expected: ['metrics'],
} satisfies WordDefinition
