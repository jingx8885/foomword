import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "CUDA Thread",
    meaning: "One execution instance of a kernel with its own thread index.",
    prompt: "Only the first tile is correct in our {target} filter. Check whether every block writes from index zero and derive the global index from blockIdx and threadIdx.",
    task: "blockIdx.x = 2 · blockDim.x = 4 · threadIdx.x = 0…3",
  },
  zh: {
    name: "CUDA 线程",
    meaning: "核函数的一次独立执行实例，有自己的块内编号。",
    prompt: "{target} 滤镜只有第一块图像是对的。帮我查是不是每个块都从下标 0 往回写，用 blockIdx 和 threadIdx 算出全局位置。",
    task: "blockIdx.x = 2 · blockDim.x = 4 · threadIdx.x = 0…3",
  },
  ja: {
    name: "CUDA スレッド",
    meaning: "ブロック内の番号を持つカーネルの実行単位です。",
    prompt: "{target} フィルターで最初のタイルしか合いません。各ブロックが 0 から書いていないか調べ、グローバル添字に直してください。",
    task: "blockIdx.x = 2 · blockDim.x = 4 · threadIdx.x = 0…3",
  },
  es: {
    name: "Hilo CUDA",
    meaning: "Instancia del kernel con su propio índice dentro del bloque.",
    prompt: "Solo sale bien el primer mosaico del filtro en {target}. Comprueba si todos escriben desde cero y calcula el índice global con blockIdx y threadIdx.",
    task: "blockIdx.x = 2 · blockDim.x = 4 · threadIdx.x = 0…3",
  },
  ko: {
    name: "CUDA 스레드",
    meaning: "블록 안에서 고유 번호를 가진 커널 실행 단위예요.",
    prompt: "{target} 필터에서 첫 타일만 맞아요. 모든 블록이 0부터 쓰는지 확인하고 blockIdx와 threadIdx로 전역 인덱스를 계산해 주세요.",
    task: "blockIdx.x = 2 · blockDim.x = 4 · threadIdx.x = 0…3",
  },
  fr: {
    name: "Thread CUDA",
    meaning: "Instance d’exécution du noyau avec un indice dans le bloc.",
    prompt: "Seule la première tuile du filtre en {target} est correcte. Vérifie si chaque bloc écrit à partir de zéro et calcule l’indice global.",
    task: "blockIdx.x = 2 · blockDim.x = 4 · threadIdx.x = 0…3",
  },
  tags: "cuda c++ nvidia gpu threadidx blockidx blockdim index 索引",
  related: ['kernel', 'thread-block', 'grid'],
  demo: () => {
    const blockDim = 4
    const blockIdx = 2
    return [0, 1, 2, 3].map(threadIdx => blockIdx * blockDim + threadIdx)
  },
  expected: [8, 9, 10, 11],
} satisfies WordDefinition
