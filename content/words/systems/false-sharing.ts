import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 7,
  order: 48,
  en: {
    name: "False Sharing",
    meaning: "Threads writing separate values in the same cache line can repeatedly invalidate each other’s cache copies.",
    prompt: "The {target} per-thread counters slow down when placed together. Map each to a cache line and benchmark padded versus adjacent layouts.",
    task: "For threads writing bytes at addresses 8 and 24, then 8 and 72, check which pairs share an aligned 64-byte cache line",
  },
  zh: {
    name: "伪共享",
    meaning: "线程分别写入同一缓存行中的不同变量时，可能反复使对方的缓存副本失效。",
    prompt: "{target} 每线程计数器放在一起反而变慢了。查是不是落在同一缓存行，对比相邻存放和补齐分行的性能。",
    task: "线程分别写入地址 [8,24] 和 [8,72] 的单字节变量，逐组判断是否位于同一条按 64 字节对齐的缓存行",
  },
  ja: {
    name: "偽共有",
    meaning: "別々の変数への書き込みでも同じキャッシュラインにあれば、互いのキャッシュを無効化し続けることがあります。",
    prompt: "{target} でカウンターのキャッシュ行を調べ、隣接配置と分離配置を比較してください。",
    task: "スレッドが書き込むバイトのアドレス [8,24] と [8,72] がそれぞれ同じ 64 バイト境界のキャッシュラインにあるか調べて",
  },
  es: {
    name: "Compartición falsa",
    meaning: "Al escribir datos distintos en una misma línea de caché, los hilos pueden invalidar repetidamente sus copias.",
    prompt: "En {target} compara contadores juntos y separados por línea de caché y mide rendimiento.",
    task: "Para escrituras de un byte en las direcciones [8,24] y [8,72], comprueba si cada par comparte una línea de caché alineada de 64 bytes",
  },
  ko: {
    name: "거짓 공유",
    meaning: "여러 스레드가 같은 캐시 라인의 서로 다른 값을 쓰면 상대의 캐시 사본을 반복해서 무효화할 수 있습니다.",
    prompt: "{target} 카운터가 캐시 라인을 공유하는지 확인하고 패딩 전후 성능을 비교해 주세요.",
    task: "스레드가 주소 [8,24]와 [8,72]에 한 바이트씩 쓸 때 각 쌍이 같은 64바이트 정렬 캐시 라인에 속하는지 확인해 줘",
  },
  fr: {
    name: "Faux partage",
    meaning: "Des fils écrivant des valeurs distinctes sur la même ligne de cache peuvent invalider leurs copies à répétition.",
    prompt: "En {target} compare les compteurs adjacents et séparés par ligne de cache puis mesure les performances.",
    task: "Pour les écritures d’un octet aux adresses [8,24] et [8,72], vérifie si chaque paire partage une ligne de cache alignée de 64 octets",
  },
  tags: "C++ Rust Go CPU multicore threading cache padding alignment performance",
  related: ['cache-line', 'cache-coherence'],
  demo: () => {
    const line = (address = 0) => Math.floor(address / 64)
    return [[8, 24], [8, 72]].map(([left, right]) => line(left) === line(right))
  },
  expected: [true, false],
} satisfies WordDefinition
