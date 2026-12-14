import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "CUDA Kernel",
    meaning: "A function launched on the GPU runs across many threads.",
    prompt: "Move our vector add to a {target} CUDA kernel. Give each element one thread, guard the last partial block and compare with the CPU loop for lengths 1, 255 and 257.",
    task: "A = [1, 2, 3] · B = [4, 5, 6] · threads = 4 · A[i] + B[i]",
  },
  zh: {
    name: "CUDA 核函数",
    meaning: "在 GPU 上启动、由许多线程并行执行的函数。",
    prompt: "把向量加法搬到 {target} 的 CUDA 核函数里。每个线程算一个元素，末块补越界判断，拿长度 1、255、257 和 CPU 循环逐项对比。",
    task: "A = [1, 2, 3] · B = [4, 5, 6] · threads = 4 · A[i] + B[i]",
  },
  ja: {
    name: "CUDA カーネル",
    meaning: "GPU の多数のスレッドで実行される関数です。",
    prompt: "ベクトル加算を {target} の CUDA カーネルに移し、1 要素 1 スレッドで末尾を保護して長さ 1、255、257 を CPU と比較してください。",
    task: "A = [1, 2, 3] · B = [4, 5, 6] · threads = 4 · A[i] + B[i]",
  },
  es: {
    name: "Kernel CUDA",
    meaning: "Función que se ejecuta en muchos hilos de la GPU.",
    prompt: "Mueve la suma a un kernel CUDA en {target}. Usa un hilo por elemento, protege el último bloque y contrasta tamaños 1, 255 y 257 con la CPU.",
    task: "A = [1, 2, 3] · B = [4, 5, 6] · threads = 4 · A[i] + B[i]",
  },
  ko: {
    name: "CUDA 커널",
    meaning: "GPU의 여러 스레드에서 병렬로 실행하는 함수예요.",
    prompt: "벡터 덧셈을 {target} CUDA 커널로 옮기고 원소당 한 스레드를 쓰세요. 마지막 블록 범위를 검사하고 길이 1, 255, 257을 CPU와 비교해 주세요.",
    task: "A = [1, 2, 3] · B = [4, 5, 6] · threads = 4 · A[i] + B[i]",
  },
  fr: {
    name: "Noyau CUDA",
    meaning: "Fonction exécutée en parallèle par de nombreux threads du GPU.",
    prompt: "Porte l’addition sur un noyau CUDA en {target}. Utilise un thread par élément, protège le dernier bloc et compare les tailles 1, 255 et 257 au CPU.",
    task: "A = [1, 2, 3] · B = [4, 5, 6] · threads = 4 · A[i] + B[i]",
  },
  tags: "cuda c++ nvidia gpu __global__ gpu function launch vector add 核函数",
  related: ['cuda-thread', 'thread-block', 'grid'],
  demo: () => {
    const left = [1, 2, 3]
    const right = [4, 5, 6]
    return Array.from({ length: 4 }, (_, index) => index).filter(index => index < left.length).map(index => left[index] + right[index])
  },
  expected: [5, 7, 9],
} satisfies WordDefinition
