import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Component",
    meaning: "A reusable piece of UI with defined inputs and behavior.",
    prompt: "Extract a shared Save button component in {target}. Disable it while saving and restore it on failure without losing the form.",
    task: "Compare the label and disabled state before and during a save.",
  },
  zh: {
    name: "组件",
    meaning: "把一块界面的外观、输入和交互封装起来，便于复用。",
    prompt: "把 {target} 里几个页面的保存按钮抽成共用组件。保存中禁止重复点击，失败后允许重试，保留表单内容。",
    task: "对比保存前和保存中的按钮文字与禁用状态。",
  },
  ja: {
    name: "コンポーネント",
    meaning: "入力と動作をまとめた再利用可能な画面部品です。",
    prompt: "{target} の保存ボタンを共通部品にし、保存中は無効化して、失敗時は入力を保ったまま再試行できるようにしてください。",
    task: "保存前と保存中の表示と無効状態を比較します。",
  },
  es: {
    name: "Componente",
    meaning: "Pieza reutilizable de interfaz con entradas y comportamiento definidos.",
    prompt: "Extrae en {target} un botón Guardar compartido. Desactívalo mientras guarda y permite reintentar sin perder el formulario.",
    task: "Compara texto y estado del botón al guardar.",
  },
  ko: {
    name: "컴포넌트",
    meaning: "입력과 동작을 묶은 재사용 가능한 화면 단위예요.",
    prompt: "{target} 저장 버튼을 공통 컴포넌트로 분리해 저장 중에는 잠그고 실패하면 입력을 유지한 채 재시도하게 해 주세요.",
    task: "저장 전과 도중의 버튼을 비교합니다.",
  },
  fr: {
    name: "Composant",
    meaning: "Élément réutilisable d’interface avec entrées et comportement définis.",
    prompt: "Extrais un bouton Enregistrer commun en {target}. Désactive-le pendant l’envoi et autorise une nouvelle tentative sans vider le formulaire.",
    task: "Compare libellé et état du bouton pendant l’envoi.",
  },
  tags: "UI React Vue props reusable frontend 组件",
  related: ['api', 'state-management', 'http-request'],
  effect: [
    "Save becomes Saving and is disabled while the request is pending.",
    "按钮从 Save 变为 Saving，等待响应时不能重复点击。",
    "保存中は Saving となり再クリックできません。",
    "Save cambia a Saving y se desactiva.",
    "저장 중 Saving으로 바뀌고 비활성화됩니다.",
    "Save devient Saving et le bouton est désactivé.",
  ],
  demo: () => {
    const button = (pending: boolean) => ({ label: pending ? 'Saving' : 'Save', disabled: pending })
    return [button(false), button(true)]
  },
  expected: [{ label: 'Save', disabled: false }, { label: 'Saving', disabled: true }],
} satisfies WordDefinition
