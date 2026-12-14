import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Time per Output Token (TPOT)",
    meaning: "Average time per subsequent token, excluding time to the first token.",
    prompt: "Fix TPOT on the {target} dashboard. Divide elapsed time after first output by output length minus one and exclude single-token replies from that average.",
    task: "output timestamps = [120, 130, 142, 156] ms → mean interval",
  },
  zh: {
    name: "后续词元平均耗时",
    meaning: "首个输出词元出现后，每多生成一个词元平均花费的时间。",
    prompt: "{target} 看板上的 TPOT 算错了。首词元到末词元的耗时除以输出数减一，只输出一个词元的请求别混进均值。",
    task: "output timestamps = [120, 130, 142, 156] ms → mean interval",
  },
  ja: {
    name: "出力トークン当たり時間",
    meaning: "初回以降のトークンを生成する平均時間です。",
    prompt: "{target} の TPOT は最初から最後までを個数−1 で割り、1 個だけの回答は平均から除いてください。",
    task: "output timestamps = [120, 130, 142, 156] ms → mean interval",
  },
  es: {
    name: "Tiempo por token de salida",
    meaning: "Tiempo medio de generación por token posterior al primero.",
    prompt: "Corrige TPOT en {target}. Divide el intervalo entre primero y último por la longitud menos uno y excluye las respuestas de un token.",
    task: "output timestamps = [120, 130, 142, 156] ms → mean interval",
  },
  ko: {
    name: "후속 토큰당 시간",
    meaning: "첫 토큰 이후 토큰 하나를 더 만드는 평균 시간이에요.",
    prompt: "{target} 대시보드에서 처음부터 끝까지 걸린 시간을 출력 수에서 1을 뺀 값으로 나누고 한 토큰 응답은 제외해 주세요.",
    task: "output timestamps = [120, 130, 142, 156] ms → mean interval",
  },
  fr: {
    name: "Temps par token de sortie",
    meaning: "Temps moyen d’un token après le premier.",
    prompt: "Corrige le TPOT en {target}. Divise la durée du premier au dernier par le nombre moins un et exclue les réponses à un token.",
    task: "output timestamps = [120, 130, 142, 156] ms → mean interval",
  },
  tags: "llm python 推理引擎 大模型 time per output token inter token latency 每词元耗时",
  related: ['ttft', 'tokens-per-second', 'p99-latency'],
  demo: () => {
    const times = [120, 130, 142, 156]
    return (times[times.length - 1] - times[0]) / (times.length - 1)
  },
  expected: 12,
} satisfies WordDefinition
