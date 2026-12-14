import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Git",
    meaning: "A version control system that tracks snapshots and branches of a project.",
    prompt: "Review the Git diff for my {target} search feature. Separate behavior changes from formatting and suggest a sequence of small, independently testable commits.",
    task: "[app.ts, test.ts] → [app.ts, test.ts, search.ts] · Compare two file lists and report additions only.",
  },
  zh: {
    name: "Git 版本控制",
    meaning: "记录项目快照、分支和合并历史的版本控制系统。",
    prompt: "帮我看一下 {target} 搜索功能的 Git diff，把行为变化和纯格式修改分开，给出每次都能单独跑测试的拆分提交方案。",
    task: "[app.ts, test.ts] → [app.ts, test.ts, search.ts] · 比较两次快照的文件列表，只列出新增文件。",
  },
  ja: {
    name: "Git",
    meaning: "プロジェクトの履歴や分岐を管理します。",
    prompt: "{target} 検索機能の Git 差分を確認し、挙動の変更と整形を分け、個別にテストできるコミット順を提案してください。",
    task: "[app.ts, test.ts] → [app.ts, test.ts, search.ts] · 2 つのファイル一覧から追加分を抽出します。",
  },
  es: {
    name: "Git",
    meaning: "Sistema que registra el historial y las ramas de un proyecto.",
    prompt: "Revisa el diff de Git de mi buscador en {target}. Separa formato de comportamiento y sugiere commits que se puedan probar por separado.",
    task: "[app.ts, test.ts] → [app.ts, test.ts, search.ts] · Compara dos listas y devuelve solo archivos añadidos.",
  },
  ko: {
    name: "Git",
    meaning: "프로젝트의 변경 이력과 브랜치를 관리해요.",
    prompt: "{target} 검색 기능의 Git diff에서 서식과 동작 변경을 나누고 각각 테스트 가능한 커밋 순서를 제안해 주세요.",
    task: "[app.ts, test.ts] → [app.ts, test.ts, search.ts] · 두 파일 목록에서 추가된 파일을 찾습니다.",
  },
  fr: {
    name: "Git",
    meaning: "Système qui suit l’historique et les branches d’un projet.",
    prompt: "Relis le diff Git du moteur de recherche en {target}. Sépare le formatage des changements de comportement et propose des commits testables séparément.",
    task: "[app.ts, test.ts] → [app.ts, test.ts, search.ts] · Compare deux listes et relève les ajouts.",
  },
  tags: "version control commit diff branch merge 版本控制",
  related: ['unit-test', 'deployment', 'rollback'],
  effect: [
    "Only {0} is new. This compares filenames, not file contents.",
    "只新增了 {0}。这里比较文件名，不判断文件内部是否修改。",
    "追加は {0} のみ。内容は比較していません。",
    "Solo se añade {0}. Se comparan nombres, no contenidos.",
    "{0}만 추가됐습니다. 파일명만 비교합니다.",
    "Seul {0} est ajouté. Comparaison des noms uniquement.",
  ],
  demo: () => {
    const before = ['app.ts','test.ts']
    const after = ['app.ts','test.ts','search.ts']
    return after.filter(path => !before.includes(path))
  },
  expected: ['search.ts'],
} satisfies WordDefinition
