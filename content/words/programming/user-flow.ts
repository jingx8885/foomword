import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "User Flow",
    meaning: "The sequence of actions and decisions a person takes to reach a goal.",
    prompt: "Map the recovery flow in our {target} editor. Where does Cancel return users, and how can they get back to an older draft without losing their current work?",
    task: "Trace four screens from opening a file to editing a restored draft.",
  },
  zh: {
    name: "用户流程",
    meaning: "用户从入口走到目标所经历的操作和选择。",
    prompt: "梳理 {target} 编辑器找回旧稿的用户流程。点取消回到哪里？怎样恢复历史版本又能保留当前修改？",
    task: "串起打开文件、选择版本、恢复和编辑四个步骤。",
  },
  ja: {
    name: "ユーザーフロー",
    meaning: "利用者が目的に達するまでの操作と選択の流れです。",
    prompt: "{target} エディタの復元フローを描き、キャンセル先と現在の編集を残して旧版に戻る方法を示してください。",
    task: "ファイルを開いてから編集までの 4 画面をたどります。",
  },
  es: {
    name: "Flujo de usuario",
    meaning: "Pasos y decisiones que llevan a una persona a su objetivo.",
    prompt: "Traza el flujo de recuperación del editor en {target}. ¿Adónde lleva cancelar y cómo volvemos a una versión anterior sin perder cambios?",
    task: "Recorre cuatro pantallas desde abrir hasta editar.",
  },
  ko: {
    name: "사용자 흐름",
    meaning: "목표에 도달하기까지 사용자가 거치는 동작과 선택이에요.",
    prompt: "{target} 편집기 복구 흐름을 그려 주세요. 취소하면 어디로 돌아가고 현재 수정본은 어떻게 보존하나요?",
    task: "열기부터 편집까지 네 단계를 따라갑니다.",
  },
  fr: {
    name: "Parcours utilisateur",
    meaning: "Suite d’actions et de choix pour atteindre un objectif.",
    prompt: "Trace le parcours de restauration dans l’éditeur en {target}. Où mène Annuler et comment revenir à une version sans perdre le travail en cours ?",
    task: "Parcours les quatre écrans de l’ouverture à l’édition.",
  },
  tags: "UX journey navigation wireframe 用户流程",
  related: ['prd', 'user-story', 'acceptance-criteria'],
  demo: () => {
    const next = { open: 'choose', choose: 'restore', restore: 'edit' }
    return ['open', next.open, next.choose, next.restore]
  },
  expected: ['open','choose','restore','edit'],
} satisfies WordDefinition
