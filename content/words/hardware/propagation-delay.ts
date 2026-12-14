import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 2,
  order: 26,
  en: {
    name: "Propagation Delay",
    meaning: "A change at a circuit input takes time to affect its output.",
    prompt: "The {target} timing sketch ignores buffer delays. Accumulate each stage’s propagation time and mark the final output transition.",
    task: "A change at 3 ns passes through three gates in series with delays [2,4,1] ns. Return the arrival time in ns",
  },
  zh: {
    name: "传播延迟",
    meaning: "电路输入变化后，经过一定时间才会影响输出。",
    prompt: "{target} 时序图漏掉了缓冲级延迟。把每级传播时间累加起来，标出输出最终跳变时刻。",
    task: "3 ns 时发生的变化经过三个串联的门，延迟依次为 [2,4,1] ns，求到达输出的时刻，单位 ns",
  },
  ja: {
    name: "伝搬遅延",
    meaning: "入力の変化が回路の出力に現れるまでにかかる時間です。",
    prompt: "{target} で各段の伝搬遅延を足し最終変化時刻を示してください。",
    task: "3 ns の変化が直列のゲートを [2,4,1] ns の遅延で通るとき、出力への到着時刻を ns で求めて",
  },
  es: {
    name: "Retardo de propagación",
    meaning: "Un cambio de entrada tarda un tiempo en afectar a la salida del circuito.",
    prompt: "Suma en {target} los retardos por etapa y marca la transición final.",
    task: "Un cambio a 3 ns atraviesa tres puertas en serie con retardos [2,4,1] ns. Devuelve el instante de llegada en ns",
  },
  ko: {
    name: "전파 지연",
    meaning: "입력 변화가 회로 출력에 전달되기까지 걸리는 시간입니다.",
    prompt: "{target}로 각 단계 전파 지연을 합쳐 최종 전환 시각을 표시해 주세요.",
    task: "3 ns에 발생한 변화가 지연 [2,4,1] ns의 직렬 게이트를 통과할 때 출력 도착 시각을 ns로 구해 줘",
  },
  fr: {
    name: "Temps de propagation",
    meaning: "Un changement à l’entrée met un certain temps à modifier la sortie.",
    prompt: "En {target} cumule les délais de propagation et marque la transition finale.",
    task: "Un changement à 3 ns traverse trois portes en série de délais [2,4,1] ns. Donne l’instant d’arrivée en ns",
  },
  tags: "timing circuit gates Verilog FPGA logic delay",
  related: ['setup-time', 'hold-time', 'critical-path', 'clock-domain-crossing'],
  demo: () => [2, 4, 1].reduce((time, delay) => time + delay, 3),
  expected: 10,
} satisfies WordDefinition
