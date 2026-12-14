import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 5,
  order: 25,
  en: {
    name: "Hold Time",
    meaning: "Data must stay stable for a minimum interval after the sampling clock edge.",
    prompt: "Measure the first data change after each {target} clock edge. Report hold violations separately from setup violations.",
    task: "A clock edge occurs at 10 ns and data changes at 11 ns. Check if this satisfies a 2 ns hold requirement",
  },
  zh: {
    name: "保持时间",
    meaning: "采样时钟沿之后，数据必须继续稳定一段最短时间。",
    prompt: "用 {target} 找每个时钟沿之后第一次数据变化，保持时间违规和建立时间违规分开报。",
    task: "时钟沿在 10 ns 到达，数据在 11 ns 变化，判断是否满足 2 ns 的保持时间要求",
  },
  ja: {
    name: "ホールド時間",
    meaning: "クロックエッジの後にデータを安定させておく最短時間です。",
    prompt: "{target} でクロック後の最初の変化を求めホールド違反を別に報告してください。",
    task: "クロックエッジが 10 ns、データ変化が 11 ns の場合にホールド時間 2 ns を満たすか判定して",
  },
  es: {
    name: "Tiempo de retención",
    meaning: "Los datos deben mantenerse estables un tiempo mínimo después del flanco.",
    prompt: "En {target} separa fallos de retención midiendo el primer cambio tras cada flanco.",
    task: "Con un flanco a 10 ns y un cambio de datos a 11 ns, comprueba si se cumplen 2 ns de retención",
  },
  ko: {
    name: "홀드 시간",
    meaning: "클록 에지 뒤에 데이터가 안정되어 있어야 하는 최소 시간입니다.",
    prompt: "{target}에서 에지 후 첫 변화를 찾아 홀드 위반을 따로 보고해 주세요.",
    task: "클록 에지가 10 ns이고 데이터가 11 ns에 바뀌면 홀드 시간 2 ns를 만족하는지 판정해 줘",
  },
  fr: {
    name: "Temps de maintien",
    meaning: "Les données doivent rester stables un temps minimal après le front de capture.",
    prompt: "En {target} détecte le premier changement après chaque front et distingue les violations de maintien.",
    task: "Avec un front à 10 ns et une variation des données à 11 ns, vérifie si le maintien de 2 ns est respecté",
  },
  tags: "timing slack STA FPGA ASIC flip-flop",
  related: ['setup-time', 'propagation-delay', 'critical-path', 'clock-domain-crossing'],
  demo: () => 11 - 10 >= 2,
  expected: false,
} satisfies WordDefinition
