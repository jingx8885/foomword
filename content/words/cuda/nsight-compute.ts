import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Nsight Compute",
    meaning: "NVIDIA’s profiler for examining individual CUDA kernels and their hardware metrics.",
    prompt: "Find the most expensive kernel in this {target} trace, then use Nsight Compute on just that launch. Compare memory and compute utilization before proposing changes.",
    task: "add 0.2 ms · matmul 2.1 ms · relu 0.1 ms → max",
  },
  zh: {
    name: "Nsight Compute 性能分析器",
    meaning: "分析单个 CUDA 核函数和硬件计数指标的工具。",
    prompt: "先从 {target} 运行记录里挑出耗时最长的核函数，再用 Nsight Compute 只采这一段。对照显存和计算单元利用率，给出优化依据。",
    task: "add 0.2 ms · matmul 2.1 ms · relu 0.1 ms → max",
  },
  ja: {
    name: "Nsight Compute",
    meaning: "CUDA カーネル単位でハードウェア指標を調べるツールです。",
    prompt: "{target} の記録で一番遅いカーネルだけを Nsight Compute で調べ、メモリと演算の利用率を比較してください。",
    task: "add 0.2 ms · matmul 2.1 ms · relu 0.1 ms → max",
  },
  es: {
    name: "Nsight Compute",
    meaning: "Perfilador de NVIDIA para kernels CUDA y sus métricas de hardware.",
    prompt: "Localiza el kernel más lento en la traza de {target} y perfílalo con Nsight Compute. Compara uso de memoria y cálculo antes de optimizar.",
    task: "add 0.2 ms · matmul 2.1 ms · relu 0.1 ms → max",
  },
  ko: {
    name: "Nsight Compute",
    meaning: "개별 CUDA 커널의 하드웨어 지표를 분석하는 도구예요.",
    prompt: "{target} 기록에서 가장 오래 걸린 커널만 Nsight Compute로 수집해 메모리와 연산 사용률을 비교해 주세요.",
    task: "add 0.2 ms · matmul 2.1 ms · relu 0.1 ms → max",
  },
  fr: {
    name: "Nsight Compute",
    meaning: "Profileur NVIDIA pour les noyaux CUDA et leurs métriques matérielles.",
    prompt: "Isole le noyau le plus lent de la trace en {target} et analyse-le avec Nsight Compute. Compare utilisation mémoire et calcul.",
    task: "add 0.2 ms · matmul 2.1 ms · relu 0.1 ms → max",
  },
  tags: "cuda c++ nvidia gpu ncu profiling profiler sm throughput roofline 性能分析",
  related: ['occupancy', 'memory-bandwidth', 'warp-divergence'],
  demo: () => {
    const samples = [{ kernel: 'add', ms: 0.2 }, { kernel: 'matmul', ms: 2.1 }, { kernel: 'relu', ms: 0.1 }]
    return samples.sort((left, right) => right.ms - left.ms)[0].kernel
  },
  expected: 'matmul',
} satisfies WordDefinition
