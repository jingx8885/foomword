import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Chunked Prefill",
    meaning: "Split long prompt processing across scheduling iterations.",
    prompt: "One long upload stalls short live chats in {target}. Reserve decode slots first and split prefill across the remaining budget. Check the largest gap between streamed tokens.",
    task: "14 prompt tokens · 8 slots/round − 2 decode slots",
  },
  zh: {
    name: "分块预填充",
    meaning: "把长输入的预填充分到多个调度轮次中完成。",
    prompt: "{target} 服务一进长文档，其他对话就卡住。先给正在生成的请求留出位置，再按剩余预算分块预填充，检查流式输出最长停顿。",
    task: "14 prompt tokens · 8 slots/round − 2 decode slots",
  },
  ja: {
    name: "分割プリフィル",
    meaning: "長い入力処理を複数の反復に分割します。",
    prompt: "{target} で長文が対話を止めます。生成枠を確保して残りで入力を分割し、出力の最大間隔を調べてください。",
    task: "14 prompt tokens · 8 slots/round − 2 decode slots",
  },
  es: {
    name: "Prellenado por bloques",
    meaning: "Reparte una entrada larga entre varias iteraciones.",
    prompt: "Un documento largo frena los chats en {target}. Reserva huecos para generar, divide la entrada y mide la pausa máxima entre tokens.",
    task: "14 prompt tokens · 8 slots/round − 2 decode slots",
  },
  ko: {
    name: "청크 프리필",
    meaning: "긴 입력을 여러 스케줄링 회차로 나눠 처리해요.",
    prompt: "{target}에서 긴 문서 때문에 대화가 멈춰요. 디코딩 자리를 먼저 확보하고 나머지로 나눠 최대 출력 간격을 측정해 주세요.",
    task: "14 prompt tokens · 8 slots/round − 2 decode slots",
  },
  fr: {
    name: "Préremplissage fractionné",
    meaning: "Répartit un long texte sur plusieurs tours.",
    prompt: "Un long document bloque les conversations en {target}. Réserve le décodage, fractionne le reste et mesure la pause maximale entre tokens.",
    task: "14 prompt tokens · 8 slots/round − 2 decode slots",
  },
  tags: "llm python 推理引擎 大模型 vllm chunking scheduling 预填充分块",
  related: ['prefill', 'kv-cache', 'paged-attention'],
  demo: () => {
    const chunk = 8 - 2
    const parts = []
    for (let remaining = 14; remaining > 0; remaining -= chunk) parts.push(Math.min(chunk, remaining))
    return parts
  },
  expected: [6,6,2],
} satisfies WordDefinition
