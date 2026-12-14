import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Shared Memory",
    meaning: "Fast on-chip storage shared by threads in one block.",
    prompt: "Adjacent threads in our {target} blur reread the same pixels. Stage a tile plus its border in shared memory and synchronize before reading it.",
    task: "tile = [2, 3, 5, 7, 11] · sum(window = 3, stride = 1)",
  },
  zh: {
    name: "共享内存",
    meaning: "同一线程块内的线程可共同使用的片上存储。",
    prompt: "{target} 模糊滤镜的相邻线程在反复读相同像素。把图块连同外圈像素一起搬进共享内存，等整块加载完再开始计算。",
    task: "tile = [2, 3, 5, 7, 11] · sum(window = 3, stride = 1)",
  },
  ja: {
    name: "共有メモリ",
    meaning: "一つのブロックで共有するチップ上の記憶領域です。",
    prompt: "{target} のぼかしで同じ画素を何度も読みます。周辺込みのタイルを共有メモリに置き、同期後に使ってください。",
    task: "tile = [2, 3, 5, 7, 11] · sum(window = 3, stride = 1)",
  },
  es: {
    name: "Memoria compartida",
    meaning: "Memoria en chip compartida por los hilos de un bloque.",
    prompt: "El desenfoque en {target} relee píxeles. Carga una tesela con su borde en memoria compartida y sincroniza antes de usarla.",
    task: "tile = [2, 3, 5, 7, 11] · sum(window = 3, stride = 1)",
  },
  ko: {
    name: "공유 메모리",
    meaning: "한 블록의 스레드가 함께 쓰는 칩 내부 저장 공간이에요.",
    prompt: "{target} 블러에서 같은 픽셀을 반복해서 읽어요. 테두리까지 공유 메모리에 올리고 동기화 후 계산해 주세요.",
    task: "tile = [2, 3, 5, 7, 11] · sum(window = 3, stride = 1)",
  },
  fr: {
    name: "Mémoire partagée",
    meaning: "Stockage sur puce partagé par les threads d’un bloc.",
    prompt: "Le flou en {target} relit les mêmes pixels. Place la tuile et son bord en mémoire partagée puis synchronise avant lecture.",
    task: "tile = [2, 3, 5, 7, 11] · sum(window = 3, stride = 1)",
  },
  tags: "cuda c++ nvidia gpu __shared__ tile reuse smem 共享内存",
  related: ['global-memory', 'memory-coalescing', 'memory-copy'],
  demo: () => {
    const tile = [2, 3, 5, 7, 11]
    return tile.slice(1, -1).map((center, index) => tile[index] + center + tile[index + 2])
  },
  expected: [10,15,23],
} satisfies WordDefinition
