import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Acceptance Criteria",
    meaning: "Observable conditions that tell the team when a feature is done.",
    prompt: "What should QA verify before we ship draft recovery in {target}? Write acceptance criteria for refresh, reopening offline and two tabs saving at once.",
    task: "Check that draft B is restored and no draft appears twice.",
  },
  zh: {
    name: "验收标准",
    meaning: "团队用来判断功能是否完成的一组可观察条件。",
    prompt: "{target} 编辑器的草稿恢复准备提测。帮我把刷新、离线重开、双标签页同时保存写成验收标准，每条都写清前置条件、操作和能看到的结果。",
    task: "核对草稿 B 已恢复且列表中没有重复草稿。",
  },
  ja: {
    name: "受け入れ基準",
    meaning: "機能の完成を判定できる具体的な条件です。",
    prompt: "{target} の下書き復元について再読み込み、オフライン再起動、2 タブ同時保存の受け入れ基準を操作と期待結果に分けてください。",
    task: "下書き B の復元と重複の有無を調べます。",
  },
  es: {
    name: "Criterios de aceptación",
    meaning: "Condiciones observables para dar por terminada una funcionalidad.",
    prompt: "Define criterios de aceptación para recuperar borradores en {target} al recargar, abrir sin red o guardar en dos pestañas. Incluye resultados visibles.",
    task: "Comprueba que se recuperó B y que no hay duplicados.",
  },
  ko: {
    name: "인수 기준",
    meaning: "기능의 완료 여부를 판단하는 구체적인 관찰 조건이에요.",
    prompt: "{target} 편집기의 새로고침, 오프라인 재실행, 두 탭 동시 저장에 대한 초안 복구 인수 기준과 예상 결과를 적어 주세요.",
    task: "초안 B가 복원되고 중복이 없는지 확인합니다.",
  },
  fr: {
    name: "Critères d’acceptation",
    meaning: "Conditions observables pour déclarer une fonctionnalité terminée.",
    prompt: "Définis les critères d’acceptation de la restauration en {target} après actualisation, réouverture hors ligne et enregistrements simultanés. Précise les résultats visibles.",
    task: "Vérifie la présence du brouillon B et l’absence de doublons.",
  },
  tags: "QA requirements Given When Then BDD 验收标准",
  related: ['prd', 'user-story', 'user-flow'],
  demo: () => {
    const restored = ['draft A', 'draft B']
    return [restored.includes('draft B'), new Set(restored).size === restored.length]
  },
  expected: [true, true],
} satisfies WordDefinition
