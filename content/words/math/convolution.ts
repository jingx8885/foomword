import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 12,
  order: 18,
  en: {
    name: "Convolution",
    meaning: "Slide a reversed kernel over a signal and sum weighted overlaps to filter it.",
    task: "Smooth [0,4,8,4] with kernel [0.25,0.5,0.25], stride 1 and no padding, keeping only full overlaps",
  },
  zh: {
    name: "卷积",
    meaning: "将翻转后的卷积核沿信号滑动，对重叠部分加权求和，实现滤波。",
    task: "用卷积核 [0.25,0.5,0.25] 平滑 [0,4,8,4]，步长 1、不补边，只返回完全重叠的结果",
  },
  ja: {
    name: "畳み込み",
    meaning: "反転したカーネルを信号上でずらし、重なる部分の重み付き和を取って信号を処理します。",
    task: "信号 [0,4,8,4] をカーネル [0.25,0.5,0.25]、ストライド 1、パディングなしで平滑化し、完全に重なる部分だけ返して",
  },
  es: {
    name: "Convolución",
    meaning: "Desliza un núcleo invertido sobre la señal y suma los productos de las zonas que se solapan.",
    task: "Suaviza [0,4,8,4] con el núcleo [0.25,0.5,0.25], paso 1 y sin relleno, conservando solo solapes completos",
  },
  ko: {
    name: "합성곱",
    meaning: "뒤집은 커널을 신호 위에서 옮기며 겹치는 부분의 가중합을 구해 필터링합니다.",
    task: "커널 [0.25,0.5,0.25], 보폭 1, 패딩 없이 [0,4,8,4]를 평활화하고 완전히 겹치는 결과만 반환해 줘",
  },
  fr: {
    name: "Convolution",
    meaning: "On fait glisser un noyau retourné sur un signal et on additionne les produits sur la zone de recouvrement.",
    task: "Lisse [0,4,8,4] avec le noyau [0.25,0.5,0.25], un pas de 1 et aucun remplissage, uniquement sur les recouvrements complets",
  },
  tags: "Python SciPy NumPy PyTorch DSP CNN filter kernel",
  related: ['fourier-transform', 'fir-filter'],
  demo: () => {
    const signal = [0, 4, 8, 4]
    const kernel = [0.25, 0.5, 0.25].reverse()
    return Array.from({ length: signal.length - kernel.length + 1 }, (_entry, start) =>
      kernel.reduce((sum, weight, index) => sum + weight * signal[start + index], 0))
  },
  expected: [4, 6],
} satisfies WordDefinition
