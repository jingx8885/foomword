import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 4,
  order: 24,
  en: {
    name: "Setup Time",
    meaning: "Data must settle for a minimum interval before the clock edge that captures it.",
    task: "Data settles at 7 ns, the clock edge is at 10 ns and setup requires 2 ns. Return the setup margin in ns",
  },
  zh: {
    name: "建立时间",
    meaning: "在采样时钟沿到来之前，数据必须提前稳定一段最短时间。",
    task: "数据在 7 ns 稳定，时钟沿在 10 ns 到达，要求建立时间为 2 ns，求建立裕量，单位 ns",
  },
  ja: {
    name: "セットアップ時間",
    meaning: "取り込みのクロックエッジ前にデータが安定している必要がある最短時間です。",
    task: "データ安定が 7 ns、クロックエッジが 10 ns、必要なセットアップ時間が 2 ns のとき余裕を ns で返して",
  },
  es: {
    name: "Tiempo de establecimiento",
    meaning: "Los datos deben estabilizarse un tiempo mínimo antes del flanco de captura.",
    task: "Los datos se estabilizan a 7 ns y el flanco llega a 10 ns. Con requisito de 2 ns calcula el margen en ns",
  },
  ko: {
    name: "셋업 시간",
    meaning: "샘플링 클록 에지 전에 데이터가 안정되어 있어야 하는 최소 시간입니다.",
    task: "데이터 안정 시각 7 ns, 클록 에지 10 ns, 필요 셋업 시간 2 ns일 때 여유를 ns로 반환해 줘",
  },
  fr: {
    name: "Temps de prépositionnement",
    meaning: "Les données doivent rester stables un temps minimal avant le front de capture.",
    task: "Les données se stabilisent à 7 ns et le front arrive à 10 ns. Calcule la marge en ns pour une exigence de 2 ns",
  },
  tags: "timing slack STA FPGA ASIC flip-flop",
  related: ['hold-time', 'propagation-delay', 'critical-path', 'clock-domain-crossing'],
  demo: () => {
    const stableBefore = 10 - 7
    return stableBefore - 2
  },
  expected: 1,
} satisfies WordDefinition
