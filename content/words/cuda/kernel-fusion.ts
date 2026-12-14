import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Kernel Fusion",
    meaning: "Combine consecutive GPU operations in one kernel to avoid intermediate transfers or launches.",
    prompt: "Fuse scale, bias and ReLU in the {target} inference path. Compare against the three-kernel version on negative and positive values and check peak temporary storage.",
    task: "[-3, 0, 2] → scale × 2 → bias + 1 → ReLU",
  },
  zh: {
    name: "核函数融合",
    meaning: "把连续的计算合进一个核函数，减少中间读写或启动开销。",
    prompt: "把 {target} 推理里的缩放、偏置和 ReLU 融合成一个核函数。拿正负输入对比原来三步的结果，再查临时显存峰值。",
    task: "[-3, 0, 2] → scale × 2 → bias + 1 → ReLU",
  },
  ja: {
    name: "カーネル融合",
    meaning: "連続する処理をまとめて中間転送や起動を減らします。",
    prompt: "{target} のスケール、バイアス、ReLU を融合し、正負の入力で元の 3 段と結果と一時メモリを比較してください。",
    task: "[-3, 0, 2] → scale × 2 → bias + 1 → ReLU",
  },
  es: {
    name: "Fusión de kernels",
    meaning: "Combina operaciones consecutivas para reducir pasos intermedios o lanzamientos.",
    prompt: "Fusiona escala, sesgo y ReLU en {target}. Compara con los tres kernels usando valores positivos y negativos y mide el pico de memoria temporal.",
    task: "[-3, 0, 2] → scale × 2 → bias + 1 → ReLU",
  },
  ko: {
    name: "커널 융합",
    meaning: "연속된 작업을 합쳐 중간 전송이나 실행 횟수를 줄여요.",
    prompt: "{target} 추론의 배율, 편향, ReLU를 합치고 양수와 음수에서 기존 세 단계의 결과 및 임시 메모리 사용량을 비교해 주세요.",
    task: "[-3, 0, 2] → scale × 2 → bias + 1 → ReLU",
  },
  fr: {
    name: "Fusion de noyaux",
    meaning: "Regroupe des opérations successives pour réduire transferts ou lancements.",
    prompt: "Fusionne échelle, biais et ReLU en {target}. Compare aux trois noyaux sur des valeurs de signes différents et mesure la mémoire temporaire maximale.",
    task: "[-3, 0, 2] → scale × 2 → bias + 1 → ReLU",
  },
  tags: "cuda c++ nvidia gpu fused operator elementwise 算子融合",
  related: ['occupancy', 'memory-bandwidth', 'warp-divergence'],
  demo: () => {
    const values = [-3, 0, 2]
    return values.map(value => Math.max(0, value * 2 + 1))
  },
  expected: [0,1,5],
} satisfies WordDefinition
