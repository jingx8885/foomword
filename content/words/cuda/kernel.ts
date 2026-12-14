import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "CUDA Kernel",
    meaning: "A function launched on the GPU runs across many threads.",
    prompt: "Port our CPU vector addition loop to a GPU kernel in {target}. Use 256 threads per block and one element per thread. Skip out-of-range indices and compare every result with the CPU version for lengths 1, 255 and 257.",
    task: "Compare GPU simulation with CPU · N = 1, 255, 257 · 256 threads/block · A[i] + B[i]",
  },
  zh: {
    name: "CUDA 核函数",
    meaning: "在 GPU 上启动、由许多线程并行执行的函数。",
    prompt: "用 {target} 把现有的向量加法循环改成 GPU 核函数。每块 256 个线程，每个线程算一个元素，索引越界就跳过。用长度 1、255、257 的向量和 CPU 版逐项对比。",
    task: "模拟 GPU，与 CPU 逐项比较 · N = 1, 255, 257 · 256 threads/block · A[i] + B[i]",
  },
  ja: {
    name: "CUDA カーネル",
    meaning: "GPU の多数のスレッドで実行される関数です。",
    prompt: "ベクトル加算のループを {target} で GPU カーネルに移してください。1 ブロック 256 スレッドで各スレッドが 1 要素を処理し、範囲外の添字はスキップします。長さ 1、255、257 で CPU 版と要素ごとに比較してください。",
    task: "GPU のシミュレーションと CPU を比較 · N = 1, 255, 257 · 256 threads/block · A[i] + B[i]",
  },
  es: {
    name: "Kernel CUDA",
    meaning: "Función que se ejecuta en muchos hilos de la GPU.",
    prompt: "Pasa el bucle de suma de vectores a un kernel de GPU en {target}. Usa 256 hilos por bloque, uno por elemento. Omite los índices fuera de rango y compara cada resultado con la versión de CPU para longitudes 1, 255 y 257.",
    task: "Compara la simulación GPU con la CPU · N = 1, 255, 257 · 256 threads/block · A[i] + B[i]",
  },
  ko: {
    name: "CUDA 커널",
    meaning: "GPU의 여러 스레드에서 병렬로 실행하는 함수예요.",
    prompt: "{target}로 벡터 덧셈 루프를 GPU 커널로 옮겨 주세요. 블록당 스레드 256개를 쓰고 각 스레드가 원소 하나를 처리하되 범위를 벗어난 인덱스는 건너뛰세요. 길이 1, 255, 257에서 CPU 버전과 원소별로 비교해 주세요.",
    task: "GPU 모의 결과와 CPU 결과 비교 · N = 1, 255, 257 · 256 threads/block · A[i] + B[i]",
  },
  fr: {
    name: "Noyau CUDA",
    meaning: "Fonction exécutée en parallèle par de nombreux threads du GPU.",
    prompt: "Porte la boucle d’addition de vecteurs sur un noyau GPU en {target}. Utilise 256 threads par bloc, un par élément. Ignore les indices hors limites et compare chaque résultat avec la version CPU pour les longueurs 1, 255 et 257.",
    task: "Comparer la simulation GPU au CPU · N = 1, 255, 257 · 256 threads/block · A[i] + B[i]",
  },
  tags: "cuda c++ nvidia gpu __global__ gpu function launch vector add 核函数",
  related: ['cuda-thread', 'thread-block', 'grid'],
  effect: [
    "For 257 elements the second block has just one active thread. All three simulations match the CPU loop.",
    "257 个元素需要两个线程块，第二块只有一个线程参与计算。三组模拟结果都与 CPU 循环一致。",
    "257 要素では 2 ブロック目で動くのは 1 スレッドだけです。3 件とも CPU と一致します。",
    "Con 257 elementos solo trabaja un hilo del segundo bloque. Los tres casos coinciden con la CPU.",
    "257개일 때 두 번째 블록에서는 스레드 하나만 일합니다. 세 결과 모두 CPU와 같습니다.",
    "Pour 257 éléments, un seul thread du second bloc travaille. Les trois résultats correspondent au CPU.",
  ],
  demo: () => {
    const blockSize = 256
    return [1, 255, 257].map(length => {
      const left = Array.from({ length }, (_, index) => index + 1)
      const right = left.map(value => value * 2)
      const cpu = left.map((value, index) => value + right[index])
      const simulated = new Float32Array(length)
      const blocks = Math.ceil(length / blockSize)
      let skipped = 0
      for (let block = 0; block < blocks; block++) {
        for (let thread = 0; thread < blockSize; thread++) {
          const index = block * blockSize + thread
          if (index >= length) {
            skipped++
            continue
          }
          simulated[index] = left[index] + right[index]
        }
      }
      const matches = cpu.every((value, index) => value === simulated[index])
      return { length, blocks, skipped, matches }
    })
  },
  expected: [
    { length: 1, blocks: 1, skipped: 255, matches: true },
    { length: 255, blocks: 1, skipped: 1, matches: true },
    { length: 257, blocks: 2, skipped: 255, matches: true },
  ],
} satisfies WordDefinition
