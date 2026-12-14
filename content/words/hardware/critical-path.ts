import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 1,
  order: 27,
  en: {
    name: "Critical Path",
    meaning: "For paths with the same timing requirement, the slowest one limits the clock rate.",
    task: "Find the maximum clock frequency in MHz for path delays [5,8,4] ns with no other timing overhead",
  },
  zh: {
    name: "关键路径",
    meaning: "时序要求相同时，最慢的路径限制了时钟频率。",
    task: "各路径延迟为 [5,8,4] ns，忽略其他时序开销，求最大时钟频率，单位 MHz",
  },
  ja: {
    name: "クリティカルパス",
    meaning: "タイミング要件が同じなら最も遅い経路がクロック速度を制限します。",
    task: "各経路の遅延が [5,8,4] ns で他の遅延がない場合の最大クロック周波数を MHz で求めて",
  },
  es: {
    name: "Ruta crítica",
    meaning: "Con los mismos requisitos temporales, el camino más lento limita la frecuencia del reloj.",
    task: "Calcula la frecuencia máxima en MHz para retardos de [5,8,4] ns sin otros costes temporales",
  },
  ko: {
    name: "임계 경로",
    meaning: "타이밍 조건이 같을 때 가장 느린 경로가 클록 속도를 제한합니다.",
    task: "경로 지연이 [5,8,4] ns이고 다른 지연이 없을 때 최대 클록 주파수를 MHz로 구해 줘",
  },
  fr: {
    name: "Chemin critique",
    meaning: "À contraintes temporelles égales, le trajet le plus lent limite la fréquence d’horloge.",
    task: "Calcule la fréquence maximale en MHz pour des délais de [5,8,4] ns sans autre délai",
  },
  tags: "STA timing FPGA ASIC Fmax synthesis",
  related: ['setup-time', 'hold-time', 'propagation-delay', 'clock-domain-crossing'],
  demo: () => 1000 / Math.max(5, 8, 4),
  expected: 125,
} satisfies WordDefinition
