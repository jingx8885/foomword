import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Wireframe",
    meaning: "A low-detail layout that shows content and actions before visual styling.",
    prompt: "Sketch the version-history panel for the {target} editor at phone and desktop widths. Keep Restore and Cancel reachable when the preview is long.",
    task: "< 600 px: ↓ · ≥ 600 px: → · Compare the rows of a two-panel layout at 390 and 1280 pixels.",
  },
  zh: {
    name: "线框图",
    meaning: "用简单框线确定内容、操作和布局的草图。",
    prompt: "给 {target} 编辑器的历史版本面板画一版手机和桌面线框图。预览内容再长，也要方便点到恢复和取消。",
    task: "< 600 px: ↓ · ≥ 600 px: → · 对照 390 和 1280 像素宽度下两个面板如何分行。",
  },
  ja: {
    name: "ワイヤーフレーム",
    meaning: "装飾前に情報と操作の配置を示す下図です。",
    prompt: "{target} エディタの履歴画面をスマホと PC 用に設計し、長いプレビューでも復元とキャンセルが押せるようにしてください。",
    task: "< 600 px: ↓ · ≥ 600 px: → · 幅 390 と 1280 でパネルの行を比較します。",
  },
  es: {
    name: "Esquema de interfaz",
    meaning: "Boceto que ubica contenido y acciones antes del diseño visual.",
    prompt: "Dibuja el historial del editor en {target} para móvil y escritorio. Mantén accesibles Restaurar y Cancelar con vistas previas largas.",
    task: "< 600 px: ↓ · ≥ 600 px: → · Compara las filas a 390 y 1280 píxeles.",
  },
  ko: {
    name: "와이어프레임",
    meaning: "시각 디자인 전에 내용과 동작의 배치를 정하는 스케치예요.",
    prompt: "{target} 편집기 버전 기록의 모바일과 데스크톱 와이어프레임을 그려 주세요. 긴 미리보기에서도 복구와 취소가 보여야 해요.",
    task: "< 600 px: ↓ · ≥ 600 px: → · 너비 390과 1280에서 패널 배치를 비교합니다.",
  },
  fr: {
    name: "Maquette filaire",
    meaning: "Croquis de la disposition du contenu et des commandes avant le style visuel.",
    prompt: "Esquisse l’historique de l’éditeur en {target} sur mobile et ordinateur. Garde Restaurer et Annuler accessibles sur les longs aperçus.",
    task: "< 600 px: ↓ · ≥ 600 px: → · Compare les lignes à 390 et 1280 pixels.",
  },
  tags: "UI layout prototype UX 线框图",
  related: ['prd', 'user-story', 'acceptance-criteria'],
  deliverable: [
    "390 px: [Versions] ↓ [Scrollable preview]\n1280 px: [Versions] | [Scrollable preview]\nPinned footer: [Cancel] [Restore]",
    "390 px：[版本列表] ↓ [可滚动预览]\n1280 px：[版本列表] ｜ [可滚动预览]\n底部固定操作栏：[取消] [恢复此版本]",
    "390 px：[履歴] ↓ [スクロール可能なプレビュー]\n1280 px：[履歴] ｜ [プレビュー]\n下部固定：[取消] [復元]",
    "390 px: [Versiones] ↓ [Vista desplazable]\n1280 px: [Versiones] | [Vista desplazable]\nPie fijo: [Cancelar] [Restaurar]",
    "390 px: [버전] ↓ [스크롤 미리보기]\n1280 px: [버전] | [스크롤 미리보기]\n하단 고정: [취소] [복원]",
    "390 px : [Versions] ↓ [Aperçu défilant]\n1280 px : [Versions] | [Aperçu défilant]\nPied fixe : [Annuler] [Restaurer]",
  ],
  effect: [
    "At 390 px the panels stack. At 1280 px they sit side by side.",
    "390 px 时上下排列，1280 px 时列表和详情并排。",
    "390 px は縦、1280 px は横並びです。",
    "A 390 px se apilan y a 1280 px van en paralelo.",
    "390 px에서는 세로, 1280 px에서는 가로 배치입니다.",
    "À 390 px les panneaux se superposent verticalement, à 1280 px ils sont côte à côte.",
  ],
  demo: () => {
    const layout = (width: number) => width < 600 ? ['list','detail'] : ['list + detail']
    return [layout(390), layout(1280)]
  },
  expected: [['list','detail'],['list + detail']],
} satisfies WordDefinition
