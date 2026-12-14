import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Context Length",
    meaning: "Maximum token window processed together by a model.",
    prompt: "Our {target} loader silently truncates long examples. Count tokens after formatting, reserve space for answers and report how many samples exceed the window.",
    task: "limit 4096 · input 3800 · reserve 512 → excess",
  },
  zh: {
    name: "上下文长度",
    meaning: "模型一次能处理的词元窗口大小。",
    prompt: "{target} 数据加载器把长样本悄悄截断了。套完模板再计数，给回答预留空间，统计有多少条超出窗口。",
    task: "limit 4096 · input 3800 · reserve 512 → excess",
  },
  ja: {
    name: "コンテキスト長",
    meaning: "一度に処理できるトークンの範囲です。",
    prompt: "{target} で整形後に回答枠を確保し、上限を超える例の件数を出してください。",
    task: "limit 4096 · input 3800 · reserve 512 → excess",
  },
  es: {
    name: "Longitud del contexto",
    meaning: "Tamaño de la ventana de tokens del modelo.",
    prompt: "Cuenta en {target} tras formatear, reserva espacio para respuestas e informa de los ejemplos que exceden el límite.",
    task: "limit 4096 · input 3800 · reserve 512 → excess",
  },
  ko: {
    name: "문맥 길이",
    meaning: "한 번에 처리하는 토큰 창 크기예요.",
    prompt: "{target}에서 서식 적용 후 답변 공간을 남기고 한도 초과 예시를 집계해 주세요.",
    task: "limit 4096 · input 3800 · reserve 512 → excess",
  },
  fr: {
    name: "Longueur de contexte",
    meaning: "Taille de la fenêtre de tokens du modèle.",
    prompt: "Compte en {target} après formatage, réserve les réponses et signale les dépassements.",
    task: "limit 4096 · input 3800 · reserve 512 → excess",
  },
  tags: "llm python 预训练 大模型 window max length truncation 窗口",
  related: ['transformer', 'self-attention', 'causal-mask'],
  demo: () => {
    const limit = 4096
    const reserved = 512
    return Math.max(0, 3800 + reserved - limit)
  },
  expected: 216,
} satisfies WordDefinition
