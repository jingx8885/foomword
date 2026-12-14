import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 5,
  order: 43,
  en: {
    name: "Context Window",
    meaning: "The token budget for what a model can consider at once, including room for its reply.",
    prompt: "The {target} chat client exceeds its context limit. Reserve room for the answer and trim oldest complete turns first, keeping the system message and current request.",
    task: "A chat has a 4096-token window. Reserve 512 for the reply and 2800 for existing messages. Return the remaining input budget",
  },
  zh: {
    name: "上下文窗口",
    meaning: "模型一次能处理的词元总预算，需要为回复预留空间。",
    prompt: "{target} 聊天经常超上下文。先给回复留出预算，再从最老的完整轮次开始删，系统消息和当前问题要保留。",
    task: "聊天上下文窗口为 4096 个词元，预留 512 个用于回复，已有消息占 2800 个，返回剩余输入预算",
  },
  ja: {
    name: "コンテキストウィンドウ",
    meaning: "モデルが一度に扱えるトークンの総量で、返信用の余裕も必要です。",
    prompt: "{target} で返信枠を確保し、システム文と最新の質問を残して古い会話単位で削ってください。",
    task: "4096 トークンのうち返信に 512、既存のメッセージに 2800 を使うとき、残りの入力枠を返す",
  },
  es: {
    name: "Ventana de contexto",
    meaning: "El límite de tokens que el modelo puede procesar a la vez incluye espacio para la respuesta.",
    prompt: "En {target} reserva espacio para responder y elimina turnos antiguos completos sin perder sistema ni pregunta actual.",
    task: "De una ventana de 4096 tokens, reserva 512 para responder y 2800 para los mensajes existentes. Devuelve el margen de entrada restante",
  },
  ko: {
    name: "컨텍스트 창",
    meaning: "모델이 한 번에 처리할 수 있는 토큰 수로, 응답을 위한 공간도 포함합니다.",
    prompt: "{target}에서 답변 공간을 남기고 시스템 문구와 최신 요청을 유지해 오래된 턴부터 제거해 주세요.",
    task: "4096토큰 중 응답에 512개, 기존 메시지에 2800개를 배정하고 남은 입력 토큰 수를 반환해 줘",
  },
  fr: {
    name: "Fenêtre de contexte",
    meaning: "Le budget de jetons que le modèle peut traiter à la fois inclut la place pour la réponse.",
    prompt: "En {target} réserve la réponse et retire les anciens tours entiers en gardant système et demande actuelle.",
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
