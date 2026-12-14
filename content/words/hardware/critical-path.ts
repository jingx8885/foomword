import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 1,
  order: 27,
  en: {
    name: "Critical Path",
    meaning: "For paths with the same timing requirement, the slowest one limits the clock rate.",
    prompt: "Find the slowest path in the {target} timing report. Compare with the clock budget and show slack for every path.",
    task: "Find the maximum clock frequency in MHz for path delays [5,8,4] ns with no other timing overhead",
  },
  zh: {
    name: "关键路径",
    meaning: "时序要求相同时，最慢的路径限制了时钟频率。",
    prompt: "用 {target} 找出时序报告最慢的路径。对照时钟周期预算，列出每条路径的剩余时间。",
    task: "各路径延迟为 [5,8,4] ns，忽略其他时序开销，求最大时钟频率，单位 MHz",
  },
  ja: {
    name: "クリティカルパス",
    meaning: "タイミング要件が同じなら最も遅い経路がクロック速度を制限します。",
    prompt: "{target} の最長経路と各経路のクロック余裕を求めてください。",
    task: "各経路の遅延が [5,8,4] ns で他の遅延がない場合の最大クロック周波数を MHz で求めて",
  },
  es: {
    name: "Ruta crítica",
    meaning: "Con los mismos requisitos temporales, el camino más lento limita la frecuencia del reloj.",
    prompt: "En {target} identifica la ruta más lenta y calcula el margen de cada una.",
    task: "Calcula la frecuencia máxima en MHz para retardos de [5,8,4] ns sin otros costes temporales",
  },
  ko: {
    name: "임계 경로",
    meaning: "타이밍 조건이 같을 때 가장 느린 경로가 클록 속도를 제한합니다.",
    prompt: "{target}에서 가장 느린 경로와 각 경로의 클록 여유를 구해 주세요.",
    task: "경로 지연이 [5,8,4] ns이고 다른 지연이 없을 때 최대 클록 주파수를 MHz로 구해 줘",
  },
  fr: {
    name: "Chemin critique",
    meaning: "À contraintes temporelles égales, le trajet le plus lent limite la fréquence d’horloge.",
    prompt: "En {target} relève le trajet le plus lent et la marge de chaque chemin.",
    task: "Calcule la fréquence maximale en MHz pour des délais de [5,8,4] ns sans autre délai",
  },
  tags: "STA timing FPGA ASIC Fmax synthesis",
  related: ['setup-time', 'hold-time', 'propagation-delay', 'clock-domain-crossing'],
  demo: () => 1000 / Math.max(5, 8, 4),
  expected: 125,
} satisfies WordDefinition
