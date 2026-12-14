import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 11,
  order: 31,
  en: {
    name: "Array Stride",
    meaning: "The distance in bytes between the starts of consecutive elements can reveal an array layout.",
    prompt: "Check whether the {target} table offsets imply a constant row stride. Report the first inconsistent gap instead of averaging it away.",
    task: "Find the common byte stride of consecutive element offsets [12,20,28,36], or null if they differ",
  },
  zh: {
    name: "数组步长",
    meaning: "相邻元素起始位置之间的字节距离可帮助识别数组布局。",
    prompt: "{target} 表格给了一组行偏移，检查相邻间距是否恒定。不一致就报第一个异常位置，别直接取均值。",
    task: "求相邻元素偏移 [12,20,28,36] 的统一字节步长，若不一致则返回 null",
  },
  ja: {
    name: "配列ストライド",
    meaning: "隣り合う要素の先頭間のバイト数から配列の配置が分かります。",
    prompt: "{target} の行間隔を調べ最初に違う位置を示してください。",
    task: "連続する要素の位置 [12,20,28,36] から共通のバイト間隔を求めて。不均一なら null を返して",
  },
  es: {
    name: "Paso de un arreglo",
    meaning: "La distancia en bytes entre los inicios de elementos consecutivos revela la disposición del arreglo.",
    prompt: "Comprueba el paso de filas en {target} y señala el primer salto irregular.",
    task: "Halla el paso común en bytes de [12,20,28,36] o devuelve null si no es uniforme",
  },
  ko: {
    name: "배열 스트라이드",
    meaning: "인접한 요소의 시작점 사이 바이트 거리로 배열 배치를 파악합니다.",
    prompt: "{target}에서 행 간격이 일정한지 확인하고 첫 불일치를 알려 주세요.",
    task: "연속 요소의 위치 [12,20,28,36]에서 공통 바이트 간격을 구하고 일정하지 않으면 null을 반환해 줘",
  },
  fr: {
    name: "Pas de tableau",
    meaning: "La distance en octets entre les débuts d’éléments voisins révèle la disposition du tableau.",
    prompt: "En {target} vérifie le pas des lignes et indique le premier écart irrégulier.",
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
