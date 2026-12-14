import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Response Format",
    meaning: "The structure and field types a model output must satisfy.",
    prompt: "Our {target} grader accepts stringified numbers. Require a JSON object with numeric answer and report formatting failures separately from incorrect values.",
    task: "{\"answer\":2} · 2 · {\"answer\":\"2\"} → answer: number",
  },
  zh: {
    name: "回答格式",
    meaning: "模型输出需要满足的结构和字段类型约定。",
    prompt: "{target} 评分器连字符串数字都算通过了。要求返回 JSON 对象，answer 必须是数字，格式错误和答案错误分开统计。",
    task: "{\"answer\":2} · 2 · {\"answer\":\"2\"} → answer: number",
  },
  ja: {
    name: "回答形式",
    meaning: "出力の構造と型の規約です。",
    prompt: "{target} で answer が数値の JSON だけを受け付け、形式違反と誤答を分けてください。",
    task: "{\"answer\":2} · 2 · {\"answer\":\"2\"} → answer: number",
  },
  es: {
    name: "Formato de respuesta",
    meaning: "Estructura y tipos exigidos a la salida.",
    prompt: "En {target} exige JSON con answer numérico y separa errores de formato de respuestas incorrectas.",
    task: "{\"answer\":2} · 2 · {\"answer\":\"2\"} → answer: number",
  },
  ko: {
    name: "응답 형식",
    meaning: "출력 구조와 필드 타입의 약속이에요.",
    prompt: "{target}에서 answer가 숫자인 JSON만 허용하고 형식 오류와 오답을 구분해 주세요.",
    task: "{\"answer\":2} · 2 · {\"answer\":\"2\"} → answer: number",
  },
  fr: {
    name: "Format de réponse",
    meaning: "Structure et types attendus de la sortie.",
    prompt: "En {target} impose un objet JSON avec answer numérique et sépare erreurs de forme et de fond.",
    task: "{\"answer\":2} · 2 · {\"answer\":\"2\"} → answer: number",
  },
  tags: "llm python 后训练 大模型 schema json structured output 格式",
  related: ['instruction-tuning', 'instruction-dataset', 'data-quality'],
  demo: () => {
    return ['{"answer":2}', '2', '{"answer":"2"}'].map(text => typeof JSON.parse(text)?.answer === 'number')
  },
  expected: [true,false,false],
} satisfies WordDefinition
