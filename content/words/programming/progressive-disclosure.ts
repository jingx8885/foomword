import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 2,
  order: 40,
  en: {
    name: "Progressive Disclosure",
    meaning: "Show essential controls first and reveal advanced options only when the user asks.",
    task: "Show only \"Name\" initially and add \"Timezone\" when Advanced is expanded. Return the visible fields in both states",
  },
  zh: {
    name: "渐进式披露",
    meaning: "先显示常用控件，用户需要时再展开高级选项。",
    task: "起初仅显示 \"Name\"，展开高级设置后增加 \"Timezone\"，返回两种状态的可见字段",
  },
  ja: {
    name: "段階的開示",
    meaning: "基本操作を先に表示し、高度な設定は求められたときに見せます。",
    task: "初期表示は \"Name\" だけにし、詳細を開くと \"Timezone\" を追加する。両状態の表示項目を返す",
  },
  es: {
    name: "Divulgación progresiva",
    meaning: "Muestra primero los controles esenciales y revela las opciones avanzadas a petición del usuario.",
    task: "Muestra solo \"Name\" al inicio y añade \"Timezone\" al abrir las opciones avanzadas. Devuelve los campos visibles en ambos estados",
  },
  ko: {
    name: "점진적 공개",
    meaning: "필수 항목부터 보여 주고 사용자가 요청할 때 고급 설정을 펼칩니다.",
    task: "처음에는 \"Name\"만 표시하고 고급 설정을 펼치면 \"Timezone\"을 추가해 두 상태의 표시 항목을 반환해 줘",
  },
  fr: {
    name: "Divulgation progressive",
    meaning: "Présente d’abord les commandes essentielles et révèle les options avancées à la demande.",
    task: "Affiche seulement \"Name\" au départ et ajoute \"Timezone\" à l’ouverture des options avancées. Renvoie les champs visibles dans chaque état",
  },
  tags: "UX UI React Vue JavaScript form accordion frontend",
  related: ['information-scent', 'perceived-latency'],
  demo: () => {
    const visible = (expanded = false) => expanded ? ['Name', 'Timezone'] : ['Name']
    return [visible(), visible(true)]
  },
  expected: [['Name'], ['Name', 'Timezone']],
} satisfies WordDefinition
