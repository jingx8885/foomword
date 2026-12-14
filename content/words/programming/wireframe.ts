import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Wireframe",
    meaning: "A low-detail layout that shows content and actions before visual styling.",
    prompt: "Sketch the version-history panel for the {target} editor at phone and desktop widths. Keep Restore and Cancel reachable when the preview is long.",
    task: "Compare the rows of a two-panel layout at 390 and 1280 pixels.",
  },
  zh: {
    name: "线框图",
    meaning: "用简单框线确定内容、操作和布局的草图。",
    prompt: "给 {target} 编辑器的历史版本面板画一版手机和桌面线框图。预览内容再长，也要方便点到恢复和取消。",
    task: "对照 390 和 1280 像素宽度下两个面板如何分行。",
  },
  ja: {
    name: "ワイヤーフレーム",
    meaning: "装飾前に情報と操作の配置を示す下図です。",
    prompt: "{target} エディタの履歴画面をスマホと PC 用に設計し、長いプレビューでも復元とキャンセルが押せるようにしてください。",
    task: "幅 390 と 1280 でパネルの行を比較します。",
  },
  es: {
    name: "Esquema de interfaz",
    meaning: "Boceto que ubica contenido y acciones antes del diseño visual.",
    prompt: "Dibuja el historial del editor en {target} para móvil y escritorio. Mantén accesibles Restaurar y Cancelar con vistas previas largas.",
    task: "Compara las filas a 390 y 1280 píxeles.",
  },
  ko: {
    name: "와이어프레임",
    meaning: "시각 디자인 전에 내용과 동작의 배치를 정하는 스케치예요.",
    prompt: "{target} 편집기 버전 기록의 모바일과 데스크톱 와이어프레임을 그려 주세요. 긴 미리보기에서도 복구와 취소가 보여야 해요.",
    task: "너비 390과 1280에서 패널 배치를 비교합니다.",
  },
  fr: {
    name: "Maquette filaire",
    meaning: "Croquis de la disposition du contenu et des commandes avant le style visuel.",
    prompt: "Esquisse l’historique de l’éditeur en {target} sur mobile et ordinateur. Garde Restaurer et Annuler accessibles sur les longs aperçus.",
    task: "Compare les lignes à 390 et 1280 pixels.",
  },
  tags: "UI layout prototype UX 线框图",
  related: ['prd', 'user-story', 'acceptance-criteria'],
  demo: () => {
    const layout = (width: number) => width < 600 ? ['list','detail'] : ['list + detail']
    return [layout(390), layout(1280)]
  },
  expected: [['list','detail'],['list + detail']],
} satisfies WordDefinition
