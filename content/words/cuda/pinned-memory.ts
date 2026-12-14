import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Pinned Memory",
    meaning: "Page-locked host memory enables asynchronous DMA transfers.",
    prompt: "The {target} uploader pins a new buffer per frame. Reuse a pool capped at 64 MiB and recycle a slot only when its transfer finishes.",
    task: "budget = 64 MiB · buffer = 12 MiB · max buffers = ?",
  },
  zh: {
    name: "页锁定内存",
    meaning: "固定主机内存页，便于设备进行异步直接内存传输。",
    prompt: "{target} 上传器每帧都要申请锁页内存。改成上限 64 MiB 的复用池，传输完成后才允许复用该槽位。",
    task: "budget = 64 MiB · buffer = 12 MiB · max buffers = ?",
  },
  ja: {
    name: "ページ固定メモリ",
    meaning: "非同期 DMA 転送に使える固定されたホストメモリです。",
    prompt: "{target} の転送で毎フレーム固定領域を確保しています。64 MiB のプールにして転送後に再利用してください。",
    task: "budget = 64 MiB · buffer = 12 MiB · max buffers = ?",
  },
  es: {
    name: "Memoria fijada",
    meaning: "Memoria del host con páginas fijas para transferencias DMA asíncronas.",
    prompt: "El cargador en {target} fija memoria por fotograma. Reutiliza un grupo de 64 MiB y libera cada hueco al acabar la transferencia.",
    task: "budget = 64 MiB · buffer = 12 MiB · max buffers = ?",
  },
  ko: {
    name: "고정 메모리",
    meaning: "비동기 DMA 전송을 위해 페이지를 고정한 호스트 메모리예요.",
    prompt: "{target} 업로더가 프레임마다 메모리를 고정해요. 64MiB 풀을 만들고 전송이 끝난 슬롯만 재사용해 주세요.",
    task: "budget = 64 MiB · buffer = 12 MiB · max buffers = ?",
  },
  fr: {
    name: "Mémoire épinglée",
    meaning: "Mémoire hôte aux pages verrouillées pour les transferts DMA asynchrones.",
    prompt: "L’envoi en {target} épingle un tampon par image. Limite le pool à 64 Mio et recycle chaque tampon après le transfert.",
    task: "budget = 64 MiB · buffer = 12 MiB · max buffers = ?",
  },
  tags: "cuda c++ nvidia gpu page locked cudamallochost dma 锁页",
  related: ['global-memory', 'shared-memory', 'memory-coalescing'],
  demo: () => {
    const limitMiB = 64
    const bufferMiB = 12
    return Math.floor(limitMiB / bufferMiB)
  },
  expected: 5,
} satisfies WordDefinition
