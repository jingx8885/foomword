import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Token Budget",
    meaning: "The maximum token positions the scheduler can process in one iteration.",
    prompt: "Our {target} batch occasionally exceeds 512 positions. Deduct active decode slots before scheduling prefill and carry any excess to the next iteration.",
    task: "budget = 512 · decode = 32 · pending prefill = 600",
  },
  zh: {
    name: "词元预算",
    meaning: "调度器在一轮内允许处理的词元位置总数上限。",
    prompt: "{target} 批次偶尔超过 512 个位置。先扣掉本轮解码占用，再分配预填充额度，剩下的留到下一轮。",
    task: "budget = 512 · decode = 32 · pending prefill = 600",
  },
  ja: {
    name: "トークン予算",
    meaning: "1 回の反復で処理できる位置数の上限です。",
    prompt: "{target} の処理が 512 枠を超えます。生成枠を先に引き、余った入力は次の反復に回してください。",
    task: "budget = 512 · decode = 32 · pending prefill = 600",
  },
  es: {
    name: "Presupuesto de tokens",
    meaning: "Límite de posiciones procesables por iteración.",
    prompt: "En {target} superamos 512 posiciones. Descuenta primero la decodificación y aplaza el prellenado sobrante.",
    task: "budget = 512 · decode = 32 · pending prefill = 600",
  },
  ko: {
    name: "토큰 예산",
    meaning: "한 회차에 처리할 수 있는 토큰 위치 수의 상한이에요.",
    prompt: "{target} 배치가 512칸을 넘어요. 디코딩 칸을 먼저 빼고 남은 입력은 다음으로 넘겨 주세요.",
    task: "budget = 512 · decode = 32 · pending prefill = 600",
  },
  fr: {
    name: "Budget de tokens",
    meaning: "Nombre maximal de positions traitées par tour.",
    prompt: "En {target} on dépasse 512 places. Déduis d’abord le décodage et reporte l’excédent d’entrée au tour suivant.",
    task: "budget = 512 · decode = 32 · pending prefill = 600",
  },
  tags: "llm python 推理引擎 大模型 max_num_batched_tokens capacity 词元预算",
  related: ['continuous-batching', 'request-scheduler', 'preemption'],
  demo: () => {
    const budget = 512
    const decoding = 32
    return Math.min(600, budget - decoding)
  },
  expected: 480,
} satisfies WordDefinition
