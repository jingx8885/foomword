import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 12,
  order: 18,
  en: {
    name: "Convolution",
    meaning: "Slide a reversed kernel over a signal and sum weighted overlaps to filter it.",
    prompt: "The sensor chart has isolated spikes. Add a three-tap convolution to the {target} preprocessing pipeline and align each smoothed point to the center timestamp without padding the ends.",
    task: "Smooth [0,4,8,4] with kernel [0.25,0.5,0.25], stride 1 and no padding, keeping only full overlaps",
  },
  zh: {
    name: "卷积",
    meaning: "将翻转后的卷积核沿信号滑动，对重叠部分加权求和，实现滤波。",
    prompt: "传感器曲线上偶尔冒尖。给 {target} 预处理加一个三点卷积平滑，结果对齐窗口中间的时间戳，首尾缺数据时别补零。",
    task: "用卷积核 [0.25,0.5,0.25] 平滑 [0,4,8,4]，步长 1、不补边，只返回完全重叠的结果",
  },
  ja: {
    name: "畳み込み",
    meaning: "反転したカーネルを信号上でずらし、重なる部分の重み付き和を取って信号を処理します。",
    prompt: "センサーのグラフに突発的なピークが出ます。{target} の前処理で 3 点の畳み込みを行い、両端を補わず中央の時刻に結果を合わせてください。",
    task: "信号 [0,4,8,4] をカーネル [0.25,0.5,0.25]、ストライド 1、パディングなしで平滑化し、完全に重なる部分だけ返して",
  },
  es: {
    name: "Convolución",
    meaning: "Desliza un núcleo invertido sobre la señal y suma los productos de las zonas que se solapan.",
    prompt: "La gráfica del sensor tiene picos aislados. Añade una convolución de tres muestras en {target} y alinea cada resultado con el instante central sin rellenar los extremos.",
    task: "Suaviza [0,4,8,4] con el núcleo [0.25,0.5,0.25], paso 1 y sin relleno, conservando solo solapes completos",
  },
  ko: {
    name: "합성곱",
    meaning: "뒤집은 커널을 신호 위에서 옮기며 겹치는 부분의 가중합을 구해 필터링합니다.",
    prompt: "센서 그래프에 순간적으로 튀는 값이 있어요. {target} 전처리에 3점 합성곱을 넣고 양 끝은 채우지 말고 가운데 시각에 결과를 맞춰 주세요.",
    task: "커널 [0.25,0.5,0.25], 보폭 1, 패딩 없이 [0,4,8,4]를 평활화하고 완전히 겹치는 결과만 반환해 줘",
  },
  fr: {
    name: "Convolution",
    meaning: "On fait glisser un noyau retourné sur un signal et on additionne les produits sur la zone de recouvrement.",
    prompt: "La courbe du capteur présente des pics isolés. Ajoute une convolution sur trois points en {target} et aligne chaque résultat sur l’horodatage central sans compléter les bords.",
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
