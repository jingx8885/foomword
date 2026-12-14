import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Acceptance Criteria",
    meaning: "Observable conditions that tell the team when a feature is done.",
    prompt: "What should QA verify before we ship draft recovery in {target}? Write acceptance criteria for refresh, reopening offline and two tabs saving at once.",
    task: "[draft A, draft B] · Check that draft B is restored and no draft appears twice.",
  },
  zh: {
    name: "验收标准",
    meaning: "团队用来判断功能是否完成的一组可观察条件。",
    prompt: "{target} 编辑器的草稿恢复准备提测。帮我把刷新、离线重开、双标签页同时保存写成验收标准，每条都写清前置条件、操作和能看到的结果。",
    task: "[draft A, draft B] · 核对草稿 B 已恢复且列表中没有重复草稿。",
  },
  ja: {
    name: "受け入れ基準",
    meaning: "機能の完成を判定できる具体的な条件です。",
    prompt: "{target} の下書き復元について再読み込み、オフライン再起動、2 タブ同時保存の受け入れ基準を操作と期待結果に分けてください。",
    task: "[draft A, draft B] · 下書き B の復元と重複の有無を調べます。",
  },
  es: {
    name: "Criterios de aceptación",
    meaning: "Condiciones observables para dar por terminada una funcionalidad.",
    prompt: "Define criterios de aceptación para recuperar borradores en {target} al recargar, abrir sin red o guardar en dos pestañas. Incluye resultados visibles.",
    task: "[draft A, draft B] · Comprueba que se recuperó B y que no hay duplicados.",
  },
  ko: {
    name: "인수 기준",
    meaning: "기능의 완료 여부를 판단하는 구체적인 관찰 조건이에요.",
    prompt: "{target} 편집기의 새로고침, 오프라인 재실행, 두 탭 동시 저장에 대한 초안 복구 인수 기준과 예상 결과를 적어 주세요.",
    task: "[draft A, draft B] · 초안 B가 복원되고 중복이 없는지 확인합니다.",
  },
  fr: {
    name: "Critères d’acceptation",
    meaning: "Conditions observables pour déclarer une fonctionnalité terminée.",
    prompt: "Définis les critères d’acceptation de la restauration en {target} après actualisation, réouverture hors ligne et enregistrements simultanés. Précise les résultats visibles.",
    task: "[draft A, draft B] · Vérifie la présence du brouillon B et l’absence de doublons.",
  },
  tags: "QA requirements Given When Then BDD 验收标准",
  related: ['prd', 'user-story', 'user-flow'],
  deliverable: [
    "Saved locally → refresh → latest text appears once.\nOffline edit → reopen offline → local draft and “Pending sync” appear.\nTwo tabs save the same revision → second save → keep both and show a conflict.",
    "已本地保存 → 刷新 → 最新草稿只出现一次。\n断网编辑并保存 → 离线重开 → 显示本地草稿和「待同步」。\n两个标签页基于同一版本修改 → 第二次保存 → 提示冲突，保留两份。",
    "保存済み → 再読み込み → 最新稿が 1 件。\nオフライン保存 → 再起動 → 下書きと「同期待ち」。\n同じ版を 2 タブで編集 → 後から保存 → 競合を通知し両方を保持。",
    "Guardado local → recargar → un único borrador actualizado.\nSin red → reabrir → borrador pendiente de sincronización.\nDos pestañas editan la misma versión → segundo guardado → aviso y dos copias.",
    "저장 후 새로고침 → 최신 초안 한 개.\n오프라인 저장 후 재실행 → 초안과 동기화 대기 표시.\n두 탭에서 같은 버전 수정 → 두 번째 저장 시 충돌 안내 및 두 버전 유지.",
    "Sauvegarde locale → actualiser → un seul brouillon à jour.\nHors ligne → rouvrir → brouillon en attente de synchronisation.\nDeux onglets modifient la même version → second enregistrement → avertir et garder les deux.",
  ],
  effect: [
    "Draft B is present and no draft appears twice.",
    "草稿 B 已恢复，列表里也没有重复项。",
    "下書き B が復元され、重複はありません。",
    "El borrador B está restaurado sin duplicados.",
    "초안 B가 복원됐고 중복이 없습니다.",
    "B est restauré sans doublon.",
  ],
  demo: () => {
    const restored = ['draft A', 'draft B']
    return [restored.includes('draft B'), new Set(restored).size === restored.length]
  },
  expected: [true, true],
} satisfies WordDefinition
