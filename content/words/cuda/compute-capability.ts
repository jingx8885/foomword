import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Compute Capability",
    meaning: "A GPU architecture version identifies supported CUDA features.",
    prompt: "The fast path in our {target} operator requires compute capability 8.0 or above. Choose the fallback on older devices and log the detected version once.",
    task: "minimum = 8.0 · GPU = [7.5, 8.0, 8.9]",
  },
  zh: {
    name: "计算能力版本",
    meaning: "GPU 架构的能力版本号，用来判断可用的硬件特性。",
    prompt: "{target} 算子的快速路径要求计算能力至少 8.0。低版本显卡自动切回通用实现，启动时记录一次检测到的版本。",
    task: "minimum = 8.0 · GPU = [7.5, 8.0, 8.9]",
  },
  ja: {
    name: "計算能力",
    meaning: "GPU が対応する機能を表すアーキテクチャの版です。",
    prompt: "{target} の高速処理には計算能力 8.0 以上が必要です。古い GPU では通常版を使い、起動時に版を記録してください。",
    task: "minimum = 8.0 · GPU = [7.5, 8.0, 8.9]",
  },
  es: {
    name: "Capacidad de cómputo",
    meaning: "Versión de arquitectura que identifica funciones de la GPU.",
    prompt: "La ruta rápida del operador en {target} exige capacidad 8.0. Elige la alternativa en GPU antiguas y registra la versión al iniciar.",
    task: "minimum = 8.0 · GPU = [7.5, 8.0, 8.9]",
  },
  ko: {
    name: "연산 능력 버전",
    meaning: "GPU가 지원하는 기능을 나타내는 아키텍처 버전이에요.",
    prompt: "{target} 연산의 고속 경로는 8.0 이상이 필요해요. 구형 GPU는 기본 경로를 쓰고 감지한 버전을 시작 시 기록해 주세요.",
    task: "minimum = 8.0 · GPU = [7.5, 8.0, 8.9]",
  },
  fr: {
    name: "Capacité de calcul",
    meaning: "Version d’architecture qui indique les fonctions du GPU.",
    prompt: "La voie rapide de notre opérateur en {target} exige la version 8.0. Prévois un repli pour les anciens GPU et journalise la version au démarrage.",
    task: "minimum = 8.0 · GPU = [7.5, 8.0, 8.9]",
  },
  tags: "cuda c++ nvidia gpu architecture sm arch 算力版本 架构",
  related: ['host-device', 'cuda-toolkit', 'nvcc'],
  demo: () => {
    const minimum = [8, 0]
    return [[7, 5], [8, 0], [8, 9]].map(([major, minor]) => major > minimum[0] || major === minimum[0] && minor >= minimum[1])
  },
  expected: [false, true, true],
} satisfies WordDefinition
