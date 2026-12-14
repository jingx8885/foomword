import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 11,
  order: 15,
  en: {
    name: "DMA",
    meaning: "A controller moves a block of data so the CPU does not need to copy each item itself.",
    prompt: "Replace the {target} audio sample copy loop with a DMA transfer model. Verify the destination block before releasing the source buffer.",
    task: "Simulate a block transfer of samples [5,8,3] into a five-byte zero buffer starting at index 1. Return the buffer",
  },
  zh: {
    name: "直接内存访问",
    meaning: "由控制器负责整块数据搬运，省去 CPU 逐项复制的工作。",
    prompt: "{target} 音频样本逐个搬运太费 CPU。换成 DMA 整块传输模型，确认目标块完整后再归还源缓冲。",
    task: "模拟整块传输，把 [5,8,3] 写入全零的五字节缓冲区，从索引 1 开始，返回结果数组",
  },
  ja: {
    name: "ダイレクトメモリアクセス",
    meaning: "コントローラーがデータをまとめて転送し、CPU による逐次コピーを省きます。",
    prompt: "{target} で音声を DMA 一括転送し、確認後に元領域を返してください。",
    task: "ゼロ初期化した 5 バイトのバッファの添字 1 から [5,8,3] を一括転送し、結果の配列を返して",
  },
  es: {
    name: "Acceso directo a memoria",
    meaning: "Un controlador transfiere bloques de datos sin que la CPU copie cada elemento.",
    prompt: "Modela DMA de audio en {target} y verifica el destino antes de liberar el origen.",
    task: "Simula la transferencia de [5,8,3] a un búfer de cinco bytes en cero desde el índice 1. Devuelve el búfer",
  },
  ko: {
    name: "직접 메모리 접근",
    meaning: "컨트롤러가 데이터 블록을 전송해 CPU가 항목마다 복사하는 수고를 덜어 줍니다.",
    prompt: "{target} 오디오 DMA 전송 후 대상 블록을 확인하고 원본을 반환해 주세요.",
    task: "0으로 채운 5바이트 버퍼의 인덱스 1부터 [5,8,3]을 블록 전송한 결과를 배열로 반환해 줘",
  },
  fr: {
    name: "Accès direct à la mémoire",
    meaning: "Un contrôleur transfère un bloc sans que le processeur copie chaque élément.",
    prompt: "Modélise le DMA audio en {target} et vérifie la destination avant de rendre la source.",
    task: "Simule le transfert de [5,8,3] dans un tampon de cinq octets à zéro à partir de l’indice 1. Renvoie le tampon",
  },
  tags: "direct memory access peripheral C C++ Rust embedded",
  related: ['memory-mapping', 'zero-copy', 'memory-mapped-i-o', 'i2s', 'sampling-rate'],
  demo: () => {
    const buffer = new Uint8Array(5)
    buffer.set([5, 8, 3], 1)
    return [...buffer]
  },
  expected: [0, 5, 8, 3, 0],
} satisfies WordDefinition
