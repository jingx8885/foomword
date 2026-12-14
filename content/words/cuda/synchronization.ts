import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Synchronization",
    meaning: "A dependency makes work wait until required earlier work is complete.",
    prompt: "The {target} tile sum changes between runs. Check the barrier after loading shared memory and ensure every thread in the block reaches it, even on edge tiles.",
    task: "barrier · arrivals = [2, 5, 3, 4] · wait = max(arrivals) − arrival",
  },
  zh: {
    name: "同步",
    meaning: "让后续工作等待它依赖的操作全部完成。",
    prompt: "{target} 分块求和每次结果都不一样。查一下共享内存填完后的屏障，边缘块里没有数据的线程也要能走到同步点。",
    task: "barrier · arrivals = [2, 5, 3, 4] · wait = max(arrivals) − arrival",
  },
  ja: {
    name: "同期",
    meaning: "依存する先行処理が完了するまで待機させます。",
    prompt: "{target} のタイル合計が毎回変わります。共有メモリ読込後のバリアに端のスレッドも到達するか確認してください。",
    task: "barrier · arrivals = [2, 5, 3, 4] · wait = max(arrivals) − arrival",
  },
  es: {
    name: "Sincronización",
    meaning: "Impide avanzar hasta que termine el trabajo del que se depende.",
    prompt: "La suma en {target} cambia en cada ejecución. Verifica que todos los hilos lleguen a la barrera tras la carga, incluso en los bordes.",
    task: "barrier · arrivals = [2, 5, 3, 4] · wait = max(arrivals) − arrival",
  },
  ko: {
    name: "동기화",
    meaning: "의존하는 작업이 끝날 때까지 기다리게 해요.",
    prompt: "{target} 타일 합이 매번 달라요. 공유 메모리를 채운 뒤 경계의 스레드도 모두 배리어에 도달하는지 확인해 주세요.",
    task: "barrier · arrivals = [2, 5, 3, 4] · wait = max(arrivals) − arrival",
  },
  fr: {
    name: "Synchronisation",
    meaning: "Elle attend que les opérations nécessaires soient terminées.",
    prompt: "La somme en {target} change à chaque essai. Vérifie que tous les threads atteignent la barrière après le chargement, même aux bords.",
    task: "barrier · arrivals = [2, 5, 3, 4] · wait = max(arrivals) − arrival",
  },
  tags: "cuda c++ nvidia gpu __syncthreads barrier cudaStreamWaitEvent 同步 屏障",
  related: ['cuda-stream', 'cuda-event', 'race-check'],
  demo: () => {
    const arrivals = [2, 5, 3, 4]
    const release = Math.max(...arrivals)
    return arrivals.map(time => release - time)
  },
  expected: [3,0,2,1],
} satisfies WordDefinition
