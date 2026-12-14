import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 11,
  order: 31,
  en: {
    name: "Array Stride",
    meaning: "The distance in bytes between the starts of consecutive elements can reveal an array layout.",
    task: "Find the common byte stride of consecutive element offsets [12,20,28,36], or null if they differ",
  },
  zh: {
    name: "数组步长",
    meaning: "相邻元素起始位置之间的字节距离可帮助识别数组布局。",
    task: "求相邻元素偏移 [12,20,28,36] 的统一字节步长，若不一致则返回 null",
  },
  ja: {
    name: "配列ストライド",
    meaning: "隣り合う要素の先頭間のバイト数から配列の配置が分かります。",
    task: "連続する要素の位置 [12,20,28,36] から共通のバイト間隔を求めて。不均一なら null を返して",
  },
  es: {
    name: "Paso de un arreglo",
    meaning: "La distancia en bytes entre los inicios de elementos consecutivos revela la disposición del arreglo.",
    task: "Halla el paso común en bytes de [12,20,28,36] o devuelve null si no es uniforme",
  },
  ko: {
    name: "배열 스트라이드",
    meaning: "인접한 요소의 시작점 사이 바이트 거리로 배열 배치를 파악합니다.",
    task: "연속 요소의 위치 [12,20,28,36]에서 공통 바이트 간격을 구하고 일정하지 않으면 null을 반환해 줘",
  },
  fr: {
    name: "Pas de tableau",
    meaning: "La distance en octets entre les débuts d’éléments voisins révèle la disposition du tableau.",
    task: "Trouve le pas commun en octets pour [12,20,28,36] ou renvoie null si le pas varie",
  },
  tags: "array indexing pointer C C++ Rust",
  related: ['type-recovery', 'function-signature', 'structure-recovery', 'enum-recovery'],
  demo: () => {
    const offsets = [12, 20, 28, 36]
    const steps = offsets.slice(1).map((offset, index) => offset - offsets[index])
    return steps.every(step => step === steps[0]) ? steps[0] : null
  },
  expected: 8,
} satisfies WordDefinition
