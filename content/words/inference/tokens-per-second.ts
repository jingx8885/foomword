import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Tokens per Second",
    meaning: "Token throughput over a measured wall-clock interval.",
    prompt: "Add aggregate output tokens per second to the {target} load report. Count completed tokens over one wall-clock window and report input tokens separately.",
    task: "outputs = [120, 80, 100] tokens · window = 5 s → tok/s",
  },
  zh: {
    name: "每秒词元数",
    meaning: "在一段实际经过的时间内，每秒处理或生成的词元数量。",
    prompt: "给 {target} 压测报告加整体输出吞吐。统计同一墙钟时间窗口内所有请求生成的词元，输入量分开算。",
    task: "outputs = [120, 80, 100] tokens · window = 5 s → tok/s",
  },
  ja: {
    name: "毎秒トークン数",
    meaning: "経過時間当たりの処理トークン数です。",
    prompt: "{target} の負荷試験で全要求の出力を同じ実時間で割り、入力は別に集計してください。",
    task: "outputs = [120, 80, 100] tokens · window = 5 s → tok/s",
  },
  es: {
    name: "Tokens por segundo",
    meaning: "Cantidad de tokens por segundo de tiempo real.",
    prompt: "En {target} agrega la salida de todas las peticiones en la misma ventana de tiempo. Informa de las entradas aparte.",
    task: "outputs = [120, 80, 100] tokens · window = 5 s → tok/s",
  },
  ko: {
    name: "초당 토큰 수",
    meaning: "실제 경과 시간당 처리하거나 생성한 토큰 수예요.",
    prompt: "{target} 부하 보고서에 같은 시간 구간의 전체 출력 처리량을 넣고 입력은 따로 집계해 주세요.",
    task: "outputs = [120, 80, 100] tokens · window = 5 s → tok/s",
  },
  fr: {
    name: "Tokens par seconde",
    meaning: "Débit de tokens sur un intervalle de temps réel.",
    prompt: "Dans le rapport en {target}, agrège les sorties sur un même intervalle et compte les entrées à part.",
    task: "outputs = [120, 80, 100] tokens · window = 5 s → tok/s",
  },
  tags: "llm python 推理引擎 大模型 tps throughput tok/s 吞吐量",
  related: ['ttft', 'tpot', 'p99-latency'],
  demo: () => {
    const counts = [120, 80, 100]
    return counts.reduce((sum, amount) => sum + amount) / 5
  },
  expected: 60,
} satisfies WordDefinition
