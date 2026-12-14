import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "CUDA Toolkit",
    meaning: "The toolkit bundles compilers, headers, libraries and tools for CUDA development.",
    prompt: "Our {target} CI image runs CUDA apps but cannot build them. Check the toolkit components, distinguish missing headers from a missing driver and fail early.",
    task: "required = [nvcc, cuda_runtime.h, cudart] · installed = [nvcc, cudart]",
  },
  zh: {
    name: "CUDA 开发工具包",
    meaning: "开发套件含编译器、头文件、库和调试分析工具。",
    prompt: "CI 镜像能运行 CUDA 程序，却编不过 {target} 项目。帮我检查工具包是否齐全，把缺头文件和缺驱动分开报错，在构建前拦住。",
    task: "required = [nvcc, cuda_runtime.h, cudart] · installed = [nvcc, cudart]",
  },
  ja: {
    name: "CUDA 開発ツールキット",
    meaning: "コンパイラ、ヘッダー、ライブラリ、開発ツールの一式です。",
    prompt: "CI で実行はできても {target} のビルドが失敗します。ヘッダー不足とドライバー不足を事前に区別してください。",
    task: "required = [nvcc, cuda_runtime.h, cudart] · installed = [nvcc, cudart]",
  },
  es: {
    name: "Kit de desarrollo CUDA",
    meaning: "Reúne compiladores, cabeceras, bibliotecas y herramientas de desarrollo.",
    prompt: "La imagen de CI ejecuta CUDA pero no compila el proyecto en {target}. Verifica el kit antes de compilar y distingue cabeceras ausentes de fallos del controlador.",
    task: "required = [nvcc, cuda_runtime.h, cudart] · installed = [nvcc, cudart]",
  },
  ko: {
    name: "CUDA 툴킷",
    meaning: "컴파일러, 헤더, 라이브러리 및 개발 도구 모음이에요.",
    prompt: "CI에서 실행은 되는데 {target} 빌드가 실패해요. 툴킷을 미리 검사해 헤더 누락과 드라이버 문제를 구분해 주세요.",
    task: "required = [nvcc, cuda_runtime.h, cudart] · installed = [nvcc, cudart]",
  },
  fr: {
    name: "Kit de développement CUDA",
    meaning: "Il réunit compilateurs, en-têtes, bibliothèques et outils de développement.",
    prompt: "L’image CI lance CUDA mais ne compile pas le projet en {target}. Contrôle le kit avant compilation et distingue les en-têtes absents des problèmes de pilote.",
    task: "required = [nvcc, cuda_runtime.h, cudart] · installed = [nvcc, cudart]",
  },
  tags: "cuda c++ nvidia gpu sdk compiler headers driver cudart 开发工具包",
  related: ['host-device', 'nvcc', 'compute-capability'],
  demo: () => {
    const installed = ['nvcc', 'cudart']
    return ['nvcc', 'cuda_runtime.h', 'cudart'].filter(item => !installed.includes(item))
  },
  expected: ['cuda_runtime.h'],
} satisfies WordDefinition
