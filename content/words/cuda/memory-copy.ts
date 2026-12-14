import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Memory Copy",
    meaning: "An explicit transfer moves bytes between memory regions.",
    prompt: "The {target} pipeline transfers more bytes than expected. Track cudaMemcpy direction and size per batch, and flag any intermediate copied back to the CPU.",
    task: "CPU → GPU [1024, 1024] B · GPU → CPU [1024] B",
  },
  zh: {
    name: "内存拷贝",
    meaning: "把指定字节数从一块内存传到另一块内存。",
    prompt: "{target} 流水线传输量偏高。按批次统计 cudaMemcpy 的方向和字节数，找出哪些中间结果被传回了 CPU。",
    task: "CPU → GPU [1024, 1024] B · GPU → CPU [1024] B",
  },
  ja: {
    name: "メモリ転送",
    meaning: "メモリ領域間で指定バイト数を転送します。",
    prompt: "{target} の転送量が多いので、バッチ別に cudaMemcpy の方向とサイズを集計し CPU に戻る中間結果を示してください。",
    task: "CPU → GPU [1024, 1024] B · GPU → CPU [1024] B",
  },
  es: {
    name: "Copia de memoria",
    meaning: "Transfiere bytes de una región de memoria a otra.",
    prompt: "El flujo en {target} mueve demasiados datos. Agrupa cudaMemcpy por dirección y bytes por lote e identifica resultados intermedios devueltos a la CPU.",
    task: "CPU → GPU [1024, 1024] B · GPU → CPU [1024] B",
  },
  ko: {
    name: "메모리 복사",
    meaning: "메모리 영역 사이에서 지정한 바이트를 옮겨요.",
    prompt: "{target} 전송량이 커요. 배치별 cudaMemcpy 방향과 바이트를 집계하고 CPU로 돌아오는 중간 결과를 찾아 주세요.",
    task: "CPU → GPU [1024, 1024] B · GPU → CPU [1024] B",
  },
  fr: {
    name: "Copie mémoire",
    meaning: "Transfert d’octets entre deux zones de mémoire.",
    prompt: "Le flux en {target} transfère trop de données. Agrège les octets de cudaMemcpy par lot et sens, puis repère les retours intermédiaires au CPU.",
    task: "CPU → GPU [1024, 1024] B · GPU → CPU [1024] B",
  },
  tags: "cuda c++ nvidia gpu cudamemcpy h2d d2h 传输 内存复制",
  related: ['global-memory', 'shared-memory', 'memory-coalescing'],
  demo: () => {
    const upload = [1024, 1024]
    const download = [1024]
    return { H2D: upload.reduce((sum, size) => sum + size), D2H: download[0] }
  },
  expected: { H2D: 2048, D2H: 1024 },
} satisfies WordDefinition
