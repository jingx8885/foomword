import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "CUDA Runtime",
    meaning: "The runtime API handles devices, memory, launches and error reporting.",
    prompt: "A failed upload in {target} surfaces much later as an empty result. Check each CUDA Runtime call and report the first failure with the API name and device ID.",
    task: "cudaMalloc = 0 · cudaMemcpy = 1 · cudaFree = 0 · success = 0",
  },
  zh: {
    name: "CUDA 运行时",
    meaning: "提供设备选择、内存管理、核函数启动和错误处理的接口。",
    prompt: "{target} 任务上传失败后很久才报空结果。给每个运行时调用补上错误检查，首次失败就带上接口名和设备编号。",
    task: "cudaMalloc = 0 · cudaMemcpy = 1 · cudaFree = 0 · success = 0",
  },
  ja: {
    name: "CUDA ランタイム",
    meaning: "デバイス管理、メモリ、起動、エラー処理を提供します。",
    prompt: "{target} の転送失敗が後から空の結果になります。各 API を確認し、最初の失敗で関数名とデバイス番号を出してください。",
    task: "cudaMalloc = 0 · cudaMemcpy = 1 · cudaFree = 0 · success = 0",
  },
  es: {
    name: "Entorno de ejecución CUDA",
    meaning: "API para gestionar dispositivos, memoria, lanzamientos y errores.",
    prompt: "Una carga fallida en {target} se descubre tarde. Revisa cada llamada y registra el primer fallo con la API y el dispositivo.",
    task: "cudaMalloc = 0 · cudaMemcpy = 1 · cudaFree = 0 · success = 0",
  },
  ko: {
    name: "CUDA 런타임",
    meaning: "장치, 메모리, 커널 실행, 오류를 다루는 API예요.",
    prompt: "{target} 업로드 실패가 한참 뒤 빈 결과로 보여요. 런타임 호출마다 검사해서 첫 오류에 API명과 장치 번호를 남겨 주세요.",
    task: "cudaMalloc = 0 · cudaMemcpy = 1 · cudaFree = 0 · success = 0",
  },
  fr: {
    name: "Environnement CUDA",
    meaning: "API de gestion des périphériques, de la mémoire, des lancements et des erreurs.",
    prompt: "Un transfert raté en {target} donne un résultat vide bien plus tard. Vérifie chaque appel et indique au premier échec l’API et le GPU.",
    task: "cudaMalloc = 0 · cudaMemcpy = 1 · cudaFree = 0 · success = 0",
  },
  tags: "cuda c++ nvidia gpu api cudart cudamalloc cudafree error 错误检查",
  related: ['host-device', 'cuda-toolkit', 'nvcc'],
  demo: () => {
    const calls = [['cudaMalloc', 0], ['cudaMemcpy', 1], ['cudaFree', 0]]
    return calls.find(([, status]) => status !== 0)
  },
  expected: ['cudaMemcpy', 1],
} satisfies WordDefinition
