import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Preference Pair",
    meaning: "A preferred and a less preferred response to the same input.",
    prompt: "Validate our {target} DPO dataset. Require identical prompts, nonempty distinct replies and a clear winner. Send ties to a separate file.",
    task: "[(yes,no), (yes,yes), (\"\",no)] → distinct nonempty pairs",
  },
  zh: {
    name: "偏好对",
    meaning: "同一个输入下，标出更受偏好和较不受偏好的两个回答。",
    prompt: "用 {target} 校验 DPO 数据。两条回答必须针对同一问题、非空且内容不同，胜负明确才保留，平局单独存。",
    task: "[(yes,no), (yes,yes), (\"\",no)] → distinct nonempty pairs",
  },
  ja: {
    name: "選好ペア",
    meaning: "同一の入力に対する優劣付きの回答です。",
    prompt: "{target} で同一質問の空でない異なる回答だけ残し、同点を分けてください。",
    task: "[(yes,no), (yes,yes), (\"\",no)] → distinct nonempty pairs",
  },
  es: {
    name: "Par de preferencias",
    meaning: "Dos respuestas ordenadas para la misma solicitud.",
    prompt: "Valida en {target} que las respuestas sean distintas, no vacías y para la misma petición. Separa empates.",
    task: "[(yes,no), (yes,yes), (\"\",no)] → distinct nonempty pairs",
  },
  ko: {
    name: "선호 쌍",
    meaning: "같은 요청의 선호 답과 비선호 답이에요.",
    prompt: "{target}로 같은 질문의 서로 다른 유효 답 쌍을 확인하고 동점을 분리해 주세요.",
    task: "[(yes,no), (yes,yes), (\"\",no)] → distinct nonempty pairs",
  },
  fr: {
    name: "Paire de préférences",
    meaning: "Deux réponses classées pour une même demande.",
    prompt: "En {target} vérifie que les réponses sont distinctes, non vides et liées à la même demande. Isole les égalités.",
    task: "[(yes,no), (yes,yes), (\"\",no)] → distinct nonempty pairs",
  },
  tags: "llm python 后训练 大模型 pairwise ranking preference dataset 偏好对",
  related: ['chosen-response', 'rejected-response', 'reward-model'],
  demo: () => {
    const pairs = [['yes','no'],['yes','yes'],['','no']]
    return pairs.filter(([chosen,rejected]) => chosen && rejected && chosen !== rejected)
  },
  expected: [['yes','no']],
} satisfies WordDefinition
