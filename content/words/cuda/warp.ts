import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Warp",
    meaning: "A CUDA warp groups 32 threads from the same block for instruction execution.",
    prompt: "A {target} reduction fails when a block has 70 threads. Inspect the final warp’s active lanes and make the reduction correct for partial warps.",
    task: "threads / block = 70 · warpSize = 32 · active lanes = ?",
  },
  zh: {
    name: "线程束",
    meaning: "同一块中按 32 个线程组织的指令执行组。",
    prompt: "{target} 归约在每块 70 个线程时算错了。查一下最后一个 warp 到底有几个有效线程，让尾部不满 32 个时也能正确求和。",
    task: "threads / block = 70 · warpSize = 32 · active lanes = ?",
  },
  ja: {
    name: "ワープ",
    meaning: "同一ブロック内の 32 スレッドからなる命令実行グループです。",
    prompt: "{target} のリダクションが 70 スレッドで失敗します。最後のワープの有効レーンを確認し、端数でも正しく合計してください。",
    task: "threads / block = 70 · warpSize = 32 · active lanes = ?",
  },
  es: {
    name: "Warp",
    meaning: "Grupo de 32 hilos del mismo bloque que ejecuta instrucciones.",
    prompt: "La reducción en {target} falla con 70 hilos. Comprueba los carriles activos del último warp y corrige las sumas parciales.",
    task: "threads / block = 70 · warpSize = 32 · active lanes = ?",
  },
  ko: {
    name: "워프",
    meaning: "같은 블록의 스레드 32개로 구성한 명령 실행 그룹이에요.",
    prompt: "{target} 리덕션이 70개 스레드에서 틀려요. 마지막 워프의 활성 레인을 확인해 불완전한 워프도 합산되게 해 주세요.",
    task: "threads / block = 70 · warpSize = 32 · active lanes = ?",
  },
  fr: {
    name: "Warp",
    meaning: "Groupe de 32 threads d’un bloc pour l’exécution des instructions.",
    prompt: "La réduction en {target} échoue à 70 threads. Vérifie les voies actives du dernier warp et corrige le cas incomplet.",
    task: "threads / block = 70 · warpSize = 32 · active lanes = ?",
  },
  tags: "cuda c++ nvidia gpu simt lane 32 warpSize 线程束",
  related: ['kernel', 'cuda-thread', 'thread-block'],
  demo: () => {
    const threads = 70
    return Array.from({ length: Math.ceil(threads / 32) }, (_, index) => Math.min(32, threads - index * 32))
  },
  expected: [32, 32, 6],
} satisfies WordDefinition
