import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 6,
  order: 28,
  en: {
    name: "Clock Domain Crossing",
    meaning: "A signal moving between unrelated clocks needs care. Two registers can synchronize a stable single-bit level.",
    prompt: "Trace a single-bit level through two {target} synchronizer stages. Show cycle latency and clearly separate ideal logic simulation from physical metastability.",
    task: "Model two ideal flip-flops in series starting at 00. For samples 011100, return the second stage after each edge",
  },
  zh: {
    name: "跨时钟域",
    meaning: "在不相关的时钟间传递信号需要同步处理，可用两级寄存器同步稳定的单比特电平。",
    prompt: "用 {target} 跟踪单比特电平经过两级同步器要几拍。注明理想逻辑波形不能模拟真实亚稳态。",
    task: "模拟两个初值为 00 的理想串联触发器。对输入采样 011100，返回每个时钟沿之后的第二级位串",
  },
  ja: {
    name: "クロックドメイン間転送",
    meaning: "異なるクロック間では同期が必要です。安定した 1 ビット信号には 2 段レジスタが使えます。",
    prompt: "{target} で 1 ビットの 2 段同期遅延を描き、実際の準安定性とは区別してください。",
    task: "初期値 00 の理想的な 2 段フリップフロップで 011100 を読み、エッジごとの 2 段目のビット列を返して",
  },
  es: {
    name: "Cruce de dominios de reloj",
    meaning: "El paso entre relojes independientes requiere cuidado. Dos registros pueden sincronizar un nivel estable de un bit.",
    prompt: "Traza en {target} dos etapas para un bit y distingue el modelo ideal de la metaestabilidad real.",
    task: "Simula dos biestables ideales en serie desde 00 con muestras 011100 y devuelve la cadena de la segunda etapa tras cada flanco",
  },
  ko: {
    name: "클록 도메인 교차",
    meaning: "다른 클록 사이에는 동기화가 필요합니다. 안정된 1비트 신호에는 2단 레지스터를 쓸 수 있습니다.",
    prompt: "{target}로 1비트 2단 동기 지연을 표시하고 이상 모델과 실제 준안정성을 구분해 주세요.",
    task: "초깃값 00인 이상적인 2단 플립플롭에 011100을 입력하고 각 에지 후 두 번째 단계의 비트열을 반환해 줘",
  },
  fr: {
    name: "Passage entre domaines d’horloge",
    meaning: "Un transfert entre horloges indépendantes demande des précautions. Deux registres peuvent synchroniser un niveau stable sur un bit.",
    prompt: "En {target} trace la synchronisation d’un bit sur deux étages et distingue simulation et métastabilité.",
    task: "Simule deux bascules idéales en série à partir de 00 avec les échantillons 011100. Renvoie la chaîne du second étage après chaque front",
  },
  tags: "CDC synchronizer metastability Verilog VHDL FPGA",
  related: ['setup-time', 'hold-time', 'propagation-delay', 'critical-path'],
  demo: () => {
    let stages = ['0', '0']
    return [...'011100'].map(sample => {
      stages = [sample, stages[0]]
      return stages[1]
    }).join('')
  },
  expected: '001110',
} satisfies WordDefinition
