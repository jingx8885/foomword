import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 5,
  order: 43,
  en: {
    name: "Context Window",
    meaning: "The token budget for what a model can consider at once, including room for its reply.",
    task: "A chat has a 4096-token window. Reserve 512 for the reply and 2800 for existing messages. Return the remaining input budget",
  },
  zh: {
    name: "上下文窗口",
    meaning: "模型一次能处理的词元总预算，需要为回复预留空间。",
    task: "聊天上下文窗口为 4096 个词元，预留 512 个用于回复，已有消息占 2800 个，返回剩余输入预算",
  },
  ja: {
    name: "コンテキストウィンドウ",
    meaning: "モデルが一度に扱えるトークンの総量で、返信用の余裕も必要です。",
    task: "4096 トークンのうち返信に 512、既存のメッセージに 2800 を使うとき、残りの入力枠を返す",
  },
  es: {
    name: "Ventana de contexto",
    meaning: "El límite de tokens que el modelo puede procesar a la vez incluye espacio para la respuesta.",
    task: "De una ventana de 4096 tokens, reserva 512 para responder y 2800 para los mensajes existentes. Devuelve el margen de entrada restante",
  },
  ko: {
    name: "컨텍스트 창",
    meaning: "모델이 한 번에 처리할 수 있는 토큰 수로, 응답을 위한 공간도 포함합니다.",
    task: "4096토큰 중 응답에 512개, 기존 메시지에 2800개를 배정하고 남은 입력 토큰 수를 반환해 줘",
  },
  fr: {
    name: "Fenêtre de contexte",
    meaning: "Le budget de jetons que le modèle peut traiter à la fois inclut la place pour la réponse.",
    task: "Sur 4096 jetons, réserve 512 pour la réponse et 2800 pour les messages existants. Renvoie la capacité restante pour la saisie",
  },
  tags: "AI LLM tokens context length prompt history inference chat",
  related: ['tokenization', 'rag', 'tool-calling'],
  demo: () => {
    const windowSize = 4096
    const reply = 512
    const history = 2800
    return Math.max(0, windowSize - reply - history)
  },
  expected: 784,
} satisfies WordDefinition
