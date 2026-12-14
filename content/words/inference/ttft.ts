import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Time to First Token (TTFT)",
    meaning: "Elapsed time from request arrival to the first generated token.",
    prompt: "Measure TTFT in the {target} gateway from request arrival to the first nonempty token. Ignore heartbeat packets and break out queue time.",
    task: "arrival = 120 ms · first output token = 185 ms",
  },
  zh: {
    name: "首词元延迟",
    meaning: "从请求到达到产生第一个输出词元所经历的时间。",
    prompt: "在 {target} 网关里统计 TTFT，从收到请求计到第一个非空词元。心跳包不要算首字，排队耗时单列。",
    task: "arrival = 120 ms · first output token = 185 ms",
  },
  ja: {
    name: "初回トークン時間",
    meaning: "要求到着から最初の生成トークンまでの時間です。",
    prompt: "{target} ゲートウェイで最初の空でないトークンまでを測り、ハートビートを除いて待ち時間を分けてください。",
    task: "arrival = 120 ms · first output token = 185 ms",
  },
  es: {
    name: "Tiempo al primer token",
    meaning: "Tiempo entre la llegada y el primer token generado.",
    prompt: "Mide TTFT en {target} hasta el primer token no vacío. Ignora señales de mantenimiento y separa el tiempo de espera.",
    task: "arrival = 120 ms · first output token = 185 ms",
  },
  ko: {
    name: "첫 토큰 지연 시간",
    meaning: "요청 도착부터 첫 출력 토큰까지 걸린 시간이에요.",
    prompt: "{target} 게이트웨이에서 첫 비어 있지 않은 토큰까지 재고 하트비트는 제외해 대기 시간을 분리해 주세요.",
    task: "arrival = 120 ms · first output token = 185 ms",
  },
  fr: {
    name: "Délai du premier token",
    meaning: "Durée entre l’arrivée et le premier token généré.",
    prompt: "Mesure le TTFT en {target} jusqu’au premier token non vide. Ignore les signaux de vie et sépare le temps d’attente.",
    task: "arrival = 120 ms · first output token = 185 ms",
  },
  tags: "llm python 推理引擎 大模型 time to first token latency streaming 首字延迟",
  related: ['tpot', 'tokens-per-second', 'p99-latency'],
  demo: () => {
    const arrival = 120
    const firstToken = 185
    return firstToken - arrival
  },
  expected: 65,
} satisfies WordDefinition
