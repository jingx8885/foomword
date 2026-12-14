import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Memory Bandwidth",
    meaning: "Bytes transferred per unit time. Effective bandwidth counts useful reads and writes.",
    prompt: "Add effective GB/s to the {target} vector benchmark. Count both input reads and the output write, exclude host transfers and state the byte formula.",
    task: "2 × read + 1 × write · 2,000,000 float32 · 0.2 ms → GB/s",
  },
  zh: {
    name: "内存带宽",
    meaning: "单位时间传输的字节数。有效带宽按实际需要的读写量计算。",
    prompt: "给 {target} 向量基准补上有效带宽。把两次读、一次写都算进去，排除主机传输耗时，列出字节公式，单位用 GB/s。",
    task: "2 × read + 1 × write · 2,000,000 float32 · 0.2 ms → GB/s",
  },
  ja: {
    name: "メモリ帯域幅",
    meaning: "単位時間の転送量で、実効値は必要な読み書きから計算します。",
    prompt: "{target} の計測に実効 GB/s を追加し、2 読み込みと 1 書き込みを含め、ホスト転送を除いた式を示してください。",
    task: "2 × read + 1 × write · 2,000,000 float32 · 0.2 ms → GB/s",
  },
  es: {
    name: "Ancho de banda",
    meaning: "Bytes transferidos por unidad de tiempo. El valor efectivo cuenta los accesos útiles.",
    prompt: "Añade GB/s efectivos al test en {target}. Cuenta dos lecturas y una escritura, excluye las copias al host y muestra la fórmula.",
    task: "2 × read + 1 × write · 2,000,000 float32 · 0.2 ms → GB/s",
  },
  ko: {
    name: "메모리 대역폭",
    meaning: "단위 시간당 전송량이며 유효 대역폭은 필요한 읽기와 쓰기로 계산해요.",
    prompt: "{target} 벡터 테스트에 유효 GB/s를 추가해 주세요. 읽기 두 번과 쓰기 한 번을 세고 호스트 전송은 제외해 주세요.",
    task: "2 × read + 1 × write · 2,000,000 float32 · 0.2 ms → GB/s",
  },
  fr: {
    name: "Bande passante",
    meaning: "Octets transférés par unité de temps. Le débit utile compte lectures et écritures nécessaires.",
    prompt: "Ajoute les Go/s utiles au test en {target}. Compte deux lectures et une écriture, exclue les transferts hôte et indique la formule.",
    task: "2 × read + 1 × write · 2,000,000 float32 · 0.2 ms → GB/s",
  },
  tags: "cuda c++ nvidia gpu gb/s effective bandwidth dram 显存带宽",
  related: ['occupancy', 'warp-divergence', 'kernel-fusion'],
  demo: () => {
    const bytes = 2_000_000 * 3 * 4
    const seconds = 0.0002
    return bytes / seconds / 1e9
  },
  expected: 120,
} satisfies WordDefinition
