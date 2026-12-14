import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Instruction Dataset",
    meaning: "A collection of requests paired with reviewed responses or conversations.",
    prompt: "Convert our FAQ export to chat JSONL in {target}. Preserve role order, reject incomplete pairs and report counts by task.",
    task: "{question: \"1+1?\", answer: \"2\"} → messages",
  },
  zh: {
    name: "指令数据集",
    meaning: "由用户请求及其审核后的回答或多轮对话组成的样本集。",
    prompt: "用 {target} 把导出的 FAQ 转成多轮对话能用的 JSONL。保留角色顺序，过滤问答不全的记录，按任务统计条数。",
    task: "{question: \"1+1?\", answer: \"2\"} → messages",
  },
  ja: {
    name: "指示データセット",
    meaning: "依頼と確認済み回答の集合です。",
    prompt: "{target} で FAQ を会話 JSONL に変換し、役割順を保って不完全な組を除いてください。",
    task: "{question: \"1+1?\", answer: \"2\"} → messages",
  },
  es: {
    name: "Datos de instrucciones",
    meaning: "Peticiones con respuestas o diálogos revisados.",
    prompt: "Convierte las FAQ a JSONL en {target}, respeta roles, descarta pares incompletos y cuenta por tarea.",
    task: "{question: \"1+1?\", answer: \"2\"} → messages",
  },
  ko: {
    name: "지시 데이터셋",
    meaning: "요청과 검수된 답변 또는 대화 모음이에요.",
    prompt: "{target}로 FAQ를 대화 JSONL로 변환하고 역할 순서를 지키며 불완전한 쌍은 제외해 주세요.",
    task: "{question: \"1+1?\", answer: \"2\"} → messages",
  },
  fr: {
    name: "Jeu d’instructions",
    meaning: "Demandes associées à des réponses vérifiées.",
    prompt: "Convertis la FAQ en JSONL avec {target}, garde les rôles en ordre et élimine les paires incomplètes.",
    task: "{question: \"1+1?\", answer: \"2\"} → messages",
  },
  tags: "llm python 后训练 大模型 messages roles jsonl 指令数据集",
  related: ['instruction-tuning', 'response-format', 'data-quality'],
  demo: () => {
    const sample = { question: '1+1?', answer: '2' }
    return [{role:'user',content:sample.question},{role:'assistant',content:sample.answer}]
  },
  expected: [{role:'user',content:'1+1?'},{role:'assistant',content:'2'}],
} satisfies WordDefinition
