import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 5,
  order: 16,
  en: {
    name: "Cache Line",
    meaning: "A CPU cache typically transfers and stores a whole block of adjacent bytes together.",
    prompt: "Group the {target} trace by 64-byte cache line. Verify addresses 63 and 64 fall into separate lines before analyzing locality.",
    task: "Return the zero-based memory block numbers for byte addresses [0,63,64,130] using aligned 64-byte cache lines",
  },
  zh: {
    name: "缓存行",
    meaning: "处理器缓存通常以一整块连续字节为单位传输和存储数据。",
    prompt: "{target} 访问记录按 64 字节缓存行分组。先确认地址 63 和 64 分在两行，再分析局部性。",
    task: "缓存行按 64 字节对齐，返回地址 [0,63,64,130] 所在的内存块编号，从 0 开始计数",
  },
  ja: {
    name: "キャッシュライン",
    meaning: "CPU キャッシュは通常、連続したバイトをまとめて転送し保存します。",
    prompt: "{target} で 64 バイト行に分け 63 と 64 が別になるか確認してください。",
    task: "64 バイト境界のキャッシュラインでアドレス [0,63,64,130] の 0 始まりのブロック番号を返して",
  },
  es: {
    name: "Línea de caché",
    meaning: "La caché de CPU suele transferir y guardar bloques de bytes contiguos.",
    prompt: "Agrupa en {target} por líneas de 64 bytes y separa direcciones 63 y 64.",
    task: "Con líneas alineadas de 64 bytes, devuelve los números de bloque desde 0 para las direcciones [0,63,64,130]",
  },
  ko: {
    name: "캐시 라인",
    meaning: "CPU 캐시는 보통 연속된 바이트를 한 블록으로 전송하고 저장합니다.",
    prompt: "{target}에서 64바이트 캐시 라인별로 묶어 63과 64를 구분해 주세요.",
    task: "64바이트 정렬 캐시 라인에서 주소 [0,63,64,130]의 0부터 센 블록 번호를 반환해 줘",
  },
  fr: {
    name: "Ligne de cache",
    meaning: "Le cache du processeur transfère et stocke en général un bloc d’octets voisins à la fois.",
    prompt: "Groupe en {target} par lignes de 64 octets et vérifie la séparation de 63 et 64.",
    task: "Avec des lignes alignées de 64 octets, renvoie les numéros de bloc depuis 0 pour les adresses [0,63,64,130]",
  },
  tags: "CPU cache locality C C++ Rust performance memory",
  related: ['false-sharing', 'cache-coherence', 'simd', 'memory-alignment'],
  demo: () => [0, 63, 64, 130].map(address => Math.floor(address / 64)),
  expected: [0, 0, 1, 2],
} satisfies WordDefinition
