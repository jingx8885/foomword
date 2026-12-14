import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Global Memory",
    meaning: "Device memory addressable by threads across blocks.",
    prompt: "Our {target} batch doubles memory use after a resize. List live global buffers in bytes and flag allocations that survive the frame.",
    task: "float32[1024] × 3 → bytes",
  },
  zh: {
    name: "全局内存",
    meaning: "不同线程块都能寻址访问的设备内存。",
    prompt: "{target} 批处理调整尺寸后显存占用翻倍。把还存活的全局缓冲区按字节列出来，标出哪些跨帧没释放。",
    task: "float32[1024] × 3 → bytes",
  },
  ja: {
    name: "グローバルメモリ",
    meaning: "全ブロックから参照できるデバイスのメモリです。",
    prompt: "{target} でリサイズ後に使用量が倍増します。各バッファのバイト数とフレームを越えて残る領域を示してください。",
    task: "float32[1024] × 3 → bytes",
  },
  es: {
    name: "Memoria global",
    meaning: "Memoria del dispositivo accesible desde distintos bloques.",
    prompt: "Tras redimensionar en {target} se duplica el consumo. Lista los búferes globales en bytes y marca los que sobreviven al fotograma.",
    task: "float32[1024] × 3 → bytes",
  },
  ko: {
    name: "전역 메모리",
    meaning: "여러 블록에서 접근할 수 있는 장치 메모리예요.",
    prompt: "{target}에서 크기 변경 후 메모리가 두 배예요. 전역 버퍼별 바이트와 프레임 뒤에도 남은 할당을 알려 주세요.",
    task: "float32[1024] × 3 → bytes",
  },
  fr: {
    name: "Mémoire globale",
    meaning: "Mémoire du GPU accessible depuis plusieurs blocs.",
    prompt: "La mémoire double après redimensionnement en {target}. Liste les tampons en octets et repère ceux qui survivent à l’image.",
    task: "float32[1024] × 3 → bytes",
  },
  tags: "cuda c++ nvidia gpu vram dram device buffer 显存",
  related: ['shared-memory', 'memory-coalescing', 'memory-copy'],
  demo: () => {
    const elements = 1024
    return elements * Float32Array.BYTES_PER_ELEMENT * 3
  },
  expected: 12288,
} satisfies WordDefinition
