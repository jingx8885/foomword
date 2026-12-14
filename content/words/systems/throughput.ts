import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Throughput",
    meaning: "Amount of useful work completed per unit time.",
    prompt: "Measure sustained read throughput in {target} using bytes actually returned, including partial reads. Report MiB/s over the full elapsed interval.",
    task: "12 MiB / 1.5 s → MiB/s",
  },
  zh: {
    name: "吞吐量",
    meaning: "单位时间内完成的有效工作量。",
    prompt: "用 {target} 测持续读取吞吐量。每次按真正读到的字节累加，包括短读，最后用总耗时换算成 MiB/s。",
    task: "12 MiB / 1.5 s → MiB/s",
  },
  ja: {
    name: "スループット",
    meaning: "単位時間に完了する処理量です。",
    prompt: "{target} で実際に読めたバイトを合計して全経過時間の MiB/s を出してください。",
    task: "12 MiB / 1.5 s → MiB/s",
  },
  es: {
    name: "Caudal",
    meaning: "Trabajo útil realizado por unidad de tiempo.",
    prompt: "En {target} acumula bytes realmente leídos, incluso lecturas parciales, y calcula MiB/s globales.",
    task: "12 MiB / 1.5 s → MiB/s",
  },
  ko: {
    name: "처리량",
    meaning: "단위 시간에 완료한 유효 작업량이에요.",
    prompt: "{target}로 실제 읽은 바이트를 합쳐 전체 경과 시간 기준 MiB/s를 구해 주세요.",
    task: "12 MiB / 1.5 s → MiB/s",
  },
  fr: {
    name: "Débit",
    meaning: "Travail utile par unité de temps.",
    prompt: "Cumule en {target} les octets réellement lus, lectures partielles comprises, et affiche les Mio/s globaux.",
    task: "12 MiB / 1.5 s → MiB/s",
  },
  tags: "rate bytes per second io 吞吐",
  related: ['benchmark', 'latency', 'profiling'],
  demo: () => {
    const bytes = 12 * 1024 ** 2
    return bytes / 1024 ** 2 / 1.5
  },
  expected: 8,
} satisfies WordDefinition
