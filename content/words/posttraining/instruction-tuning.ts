import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Instruction Tuning",
    meaning: "Train on task instructions and desired answers to improve instruction following.",
    prompt: "Prepare instruction tuning data in {target} for translation and summarization. Reject missing answers and hold out unseen phrasings for evaluation.",
    task: "translate → Hello · summarize → \"\" · missing targets",
  },
  zh: {
    name: "指令微调",
    meaning: "用具体任务指令和期望回答训练模型，让模型更好地遵循指令。",
    prompt: "用 {target} 把翻译和摘要样本整理成指令微调数据。缺少示范回答的先剔除，每类留一些不同问法做评测。",
    task: "translate → Hello · summarize → \"\" · missing targets",
  },
  ja: {
    name: "指示チューニング",
    meaning: "指示と模範回答で指示に従う能力を学習します。",
    prompt: "{target} で翻訳と要約の空回答を除き、未見の言い回しを評価用に残してください。",
    task: "translate → Hello · summarize → \"\" · missing targets",
  },
  es: {
    name: "Ajuste por instrucciones",
    meaning: "Entrena con instrucciones y respuestas deseadas.",
    prompt: "Prepara traducción y resumen en {target}, descarta respuestas vacías y reserva formulaciones nuevas.",
    task: "translate → Hello · summarize → \"\" · missing targets",
  },
  ko: {
    name: "지시 튜닝",
    meaning: "지시와 모범 답변으로 지시 이행 능력을 높여요.",
    prompt: "{target}로 번역과 요약의 빈 답을 제외하고 다른 표현을 평가용으로 남겨 주세요.",
    task: "translate → Hello · summarize → \"\" · missing targets",
  },
  fr: {
    name: "Ajustement sur instructions",
    meaning: "Entraîne à suivre des consignes avec des réponses attendues.",
    prompt: "Prépare traduction et résumé en {target}, écarte les réponses vides et réserve des formulations inédites.",
    task: "translate → Hello · summarize → \"\" · missing targets",
  },
  tags: "llm python 后训练 大模型 instruction following 指令微调",
  related: ['instruction-dataset', 'response-format', 'data-quality'],
  demo: () => {
    const tasks = [{ task: 'translate', reply: 'Hello' },{ task: 'summarize', reply: '' }]
    return tasks.filter(row => !row.reply.trim()).map(row => row.task)
  },
  expected: ['summarize'],
} satisfies WordDefinition
