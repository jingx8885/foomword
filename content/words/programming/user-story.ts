import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "User Story",
    meaning: "A short description of who needs a feature, what they want to do and why.",
    prompt: "Turn draft recovery in our {target} editor into user stories for writers and reviewers. Which actions must stay read-only for reviewers?",
    task: "Check a story for a role, action and benefit.",
  },
  zh: {
    name: "用户故事",
    meaning: "从使用者的角度写出身份、想做的事和理由。",
    prompt: "把 {target} 编辑器的草稿恢复拆成作者和审阅者两条用户故事，标出审阅者只能查看的操作。",
    task: "检查一条用户故事是否包含角色、动作和收益。",
  },
  ja: {
    name: "ユーザーストーリー",
    meaning: "誰が何をしたいか、その理由を利用者の視点で表します。",
    prompt: "{target} エディタの下書き復元を執筆者と校閲者のユーザーストーリーに分け、閲覧に限る操作を示してください。",
    task: "役割、行動、利点が揃っているか調べます。",
  },
  es: {
    name: "Historia de usuario",
    meaning: "Explica quién necesita una función, qué quiere hacer y para qué.",
    prompt: "Escribe historias de recuperación de borradores para autores y revisores del editor en {target}. Identifica las acciones de solo lectura.",
    task: "Comprueba que haya rol, acción y beneficio.",
  },
  ko: {
    name: "사용자 스토리",
    meaning: "누가 무엇을 왜 원하는지 사용자 관점에서 적어요.",
    prompt: "{target} 편집기 초안 복구를 작성자와 검토자의 사용자 스토리로 나누고 읽기 전용인 동작을 표시해 주세요.",
    task: "역할, 동작, 이점이 모두 있는지 확인합니다.",
  },
  fr: {
    name: "Récit utilisateur",
    meaning: "Il décrit qui veut faire quoi et dans quel but.",
    prompt: "Écris les récits de restauration de brouillons pour auteurs et relecteurs de l’éditeur en {target}. Précise les actions en lecture seule.",
    task: "Vérifie la présence du rôle, de l’action et du bénéfice.",
  },
  tags: "agile product requirement role goal 用户故事",
  related: ['prd', 'acceptance-criteria', 'user-flow'],
  demo: () => {
    const story = { role: 'writer', action: 'resume', benefit: 'avoid retyping' }
    return Object.values(story).every(value => value.trim().length > 0)
  },
  expected: true,
} satisfies WordDefinition
