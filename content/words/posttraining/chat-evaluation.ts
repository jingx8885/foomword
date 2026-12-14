import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Chat Evaluation",
    meaning: "Check conversation quality over one or more turns using explicit criteria.",
    prompt: "Our {target} bot loses constraints on follow-ups. Replay two-turn chats and count success only when both replies follow the user’s format.",
    task: "turn checks = [[1,1],[1,0],[0,1]] → all-pass sessions",
  },
  zh: {
    name: "对话评测",
    meaning: "按明确标准检查单轮或多轮对话的表现。",
    prompt: "{target} 助手被追问时总忘记格式要求。回放两轮对话，两次都遵守用户要求的才计为会话通过。",
    task: "turn checks = [[1,1],[1,0],[0,1]] → all-pass sessions",
  },
  ja: {
    name: "対話評価",
    meaning: "複数ターンの回答を基準に沿って評価します。",
    prompt: "{target} で 2 往復を再生し、両方が書式を守った対話だけ数えてください。",
    task: "turn checks = [[1,1],[1,0],[0,1]] → all-pass sessions",
  },
  es: {
    name: "Evaluación de diálogo",
    meaning: "Comprueba las respuestas según criterios explícitos.",
    prompt: "Reproduce dos turnos en {target} y exige que ambos respeten el formato para aprobar.",
    task: "turn checks = [[1,1],[1,0],[0,1]] → all-pass sessions",
  },
  ko: {
    name: "대화 평가",
    meaning: "명시한 기준으로 대화 품질을 평가해요.",
    prompt: "{target}로 두 턴을 재생해 모두 형식을 지킨 대화만 통과시켜 주세요.",
    task: "turn checks = [[1,1],[1,0],[0,1]] → all-pass sessions",
  },
  fr: {
    name: "Évaluation de dialogue",
    meaning: "Contrôle les réponses selon des critères explicites.",
    prompt: "Rejoue deux tours en {target} et valide seulement les dialogues respectant deux fois le format.",
    task: "turn checks = [[1,1],[1,0],[0,1]] → all-pass sessions",
  },
  tags: "llm python 后训练 大模型 multi turn eval 对话评估",
  related: ['sft', 'fine-tuning', 'lora'],
  demo: () => {
    const sessions = [[true,true],[true,false],[false,true]]
    return sessions.filter(session => session.every(Boolean)).length
  },
  expected: 1,
} satisfies WordDefinition
