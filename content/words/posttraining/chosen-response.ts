import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Chosen Response",
    meaning: "The response preferred by annotators under a stated rubric.",
    prompt: "Map majority votes back to original answer IDs in {target}. Randomized display order must not swap the chosen label.",
    task: "votes = [B, A, B] → majority",
  },
  zh: {
    name: "优选回答",
    meaning: "评审按给定标准更偏好的回答。",
    prompt: "用 {target} 把多数票对应的回答写到 chosen。评审时展示顺序打乱过，务必按原始回答 ID 还原。",
    task: "votes = [B, A, B] → majority",
  },
  ja: {
    name: "選ばれた回答",
    meaning: "評価基準で好まれた回答です。",
    prompt: "{target} で表示順を戻し、多数票を元の回答 ID に対応させてください。",
    task: "votes = [B, A, B] → majority",
  },
  es: {
    name: "Respuesta preferida",
    meaning: "Respuesta favorecida según la rúbrica.",
    prompt: "En {target} recupera el ID ganador por mayoría sin confundir el orden aleatorio de presentación.",
    task: "votes = [B, A, B] → majority",
  },
  ko: {
    name: "선호 답변",
    meaning: "기준에 따라 더 좋은 평가를 받은 답이에요.",
    prompt: "{target}에서 섞인 표시 순서를 복원해 다수표를 원래 답변 ID에 연결해 주세요.",
    task: "votes = [B, A, B] → majority",
  },
  fr: {
    name: "Réponse préférée",
    meaning: "Réponse retenue selon la grille.",
    prompt: "En {target} rattache la majorité aux ID initiaux malgré l’ordre aléatoire des réponses.",
    task: "votes = [B, A, B] → majority",
  },
  tags: "llm python 后训练 大模型 preferred winner 优选",
  related: ['preference-pair', 'rejected-response', 'reward-model'],
  demo: () => {
    const votes = ['B','A','B']
    return votes.filter(vote => vote === 'B').length > votes.length/2 ? 'B' : 'A'
  },
  expected: 'B',
} satisfies WordDefinition
