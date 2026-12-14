import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Time to First Token (TTFT)",
    meaning: "Elapsed time from request arrival to the first generated token.",
    prompt: "Measure TTFT in the {target} gateway from request arrival to the first nonempty token. Ignore heartbeat packets and break out queue time.",
    task: "Arrival 120 ms, start 145 ms, heartbeat 150 ms, first token 185 ms. Report queue time and TTFT.",
  },
  zh: {
    name: "首词元延迟",
    meaning: "从请求到达到产生第一个输出词元所经历的时间。",
    prompt: "在 {target} 网关里统计 TTFT，从收到请求计到第一个非空词元。心跳包不要算首字，排队耗时单列。",
    task: "120 ms 收到请求，145 ms 开始处理，150 ms 收到心跳，185 ms 收到首个词元。分别计算排队时间和 TTFT。",
  },
  ja: {
    name: "初回トークン時間",
    meaning: "要求到着から最初の生成トークンまでの時間です。",
    prompt: "{target} ゲートウェイで最初の空でないトークンまでを測り、ハートビートを除いて待ち時間を分けてください。",
    task: "到着 120 ms、処理開始 145 ms、ハートビート 150 ms、最初のトークン 185 ms。待ち時間と TTFT を計算。",
  },
  es: {
    name: "Tiempo al primer token",
    meaning: "Tiempo entre la llegada y el primer token generado.",
    prompt: "Mide TTFT en {target} hasta el primer token no vacío. Ignora señales de mantenimiento y separa el tiempo de espera.",
    task: "Llegada 120 ms, inicio 145 ms, latido 150 ms, primer token 185 ms. Calcula cola y TTFT.",
  },
  ko: {
    name: "첫 토큰 지연 시간",
    meaning: "요청 도착부터 첫 출력 토큰까지 걸린 시간이에요.",
    prompt: "{target} 게이트웨이에서 첫 비어 있지 않은 토큰까지 재고 하트비트는 제외해 대기 시간을 분리해 주세요.",
    task: "도착 120 ms, 시작 145 ms, 하트비트 150 ms, 첫 토큰 185 ms. 대기 시간과 TTFT를 구하세요.",
  },
  fr: {
    name: "Délai du premier token",
    meaning: "Durée entre l’arrivée et le premier token généré.",
    prompt: "Mesure le TTFT en {target} jusqu’au premier token non vide. Ignore les signaux de vie et sépare le temps d’attente.",
    task: "Arrivée 120 ms, début 145 ms, signal de vie 150 ms, premier token 185 ms. Calcule l’attente et le TTFT.",
  },
  tags: "llm python 推理引擎 大模型 time to first token latency streaming 首字延迟",
  related: ['tpot', 'tokens-per-second', 'p99-latency'],
  demo: () => {
    const arrival = 120
    const start = 145
    const packets = [{ time: 150, text: '' }, { time: 185, text: 'Hi' }]
    const firstToken = packets.find(packet => packet.text.length > 0)!
    return { queueMs: start - arrival, ttftMs: firstToken.time - arrival }
  },
  expected: { queueMs: 25, ttftMs: 65 },
  effect: [
    'The first token took {ttftMs} ms, including {queueMs} ms in the queue. The heartbeat did not stop the clock.',
    '首个词元用了 {ttftMs} ms，包含排队的 {queueMs} ms。收到心跳时还没有内容，不能停表。',
    '最初のトークンまで {ttftMs} ms、うち待ち時間が {queueMs} ms。ハートビートは数えません。',
    'Primer token en {ttftMs} ms, incluidos {queueMs} ms en cola. El latido no detiene el reloj.',
    '첫 토큰까지 {ttftMs} ms, 그중 대기 시간은 {queueMs} ms입니다. 하트비트는 제외합니다.',
    'Premier token en {ttftMs} ms, dont {queueMs} ms d’attente. Le signal de vie ne compte pas.',
  ],
} satisfies WordDefinition
