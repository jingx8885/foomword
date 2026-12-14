import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Response Time",
    meaning: "Delay between an input event and the resulting output change.",
    prompt: "Measure the {target} button-to-LED response from paired edges. Report the worst case and list samples exceeding 8 ms.",
    task: "(button, LED) = [(10,14),(30,39),(50,53)] ms → worst response",
  },
  zh: {
    name: "响应时间",
    meaning: "从输入事件发生到输出产生相应变化的时间间隔。",
    prompt: "用 {target} 配对按键和 LED 的边沿，测出按下到灯亮的最坏响应时间，列出超过 8 毫秒的样本。",
    task: "(button, LED) = [(10,14),(30,39),(50,53)] ms → worst response",
  },
  ja: {
    name: "応答時間",
    meaning: "入力から出力が変わるまでの時間です。",
    prompt: "{target} でボタンから LED までの最大遅延と 8 ms 超の例を示してください。",
    task: "(button, LED) = [(10,14),(30,39),(50,53)] ms → worst response",
  },
  es: {
    name: "Tiempo de respuesta",
    meaning: "Tiempo desde la entrada hasta el cambio de salida.",
    prompt: "En {target} mide la demora del botón al LED e indica el máximo y casos de más de 8 ms.",
    task: "(button, LED) = [(10,14),(30,39),(50,53)] ms → worst response",
  },
  ko: {
    name: "응답 시간",
    meaning: "입력부터 출력 변화까지 걸린 시간이에요.",
    prompt: "{target}에서 버튼과 LED 에지를 짝지어 최대 지연과 8ms 초과 건을 알려 주세요.",
    task: "(button, LED) = [(10,14),(30,39),(50,53)] ms → worst response",
  },
  fr: {
    name: "Temps de réponse",
    meaning: "Délai entre l’entrée et la variation de sortie.",
    prompt: "Mesure en {target} le délai bouton-LED, indique le maximum et les cas au-delà de 8 ms.",
    task: "(button, LED) = [(10,14),(30,39),(50,53)] ms → worst response",
  },
  tags: "real time interrupt deadline 响应时间",
  related: ['timing-diagram', 'clock-frequency', 'critical-path'],
  demo: () => {
    const edges = [[10,14],[30,39],[50,53]]
    return Math.max(...edges.map(([press,light]) => light-press))
  },
  expected: 9,
} satisfies WordDefinition
