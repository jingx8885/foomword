import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 3,
  order: 4,
  en: {
    name: "Heap",
    meaning: "A region for dynamic allocations whose lifetimes can extend beyond the function that created them.",
    prompt: "Track live heap bytes after each {target} allocation and release. Repeatedly opening and closing the same document should return usage to baseline.",
    task: "Model an empty 16-byte heap. Allocate blocks of 4 and 6 bytes, release the first and return the total free bytes, ignoring overhead",
  },
  zh: {
    name: "堆内存",
    meaning: "用于动态分配的内存区域，分配的对象可在创建它的函数返回后继续存在。",
    prompt: "{target} 文档反复开关后内存一直涨。每次堆分配和释放后记下在用字节，关闭后应回到初始值。",
    task: "模拟初始空闲的 16 字节堆，分配 4 和 6 字节，释放第一块，不计额外开销，返回空闲字节总数",
  },
  ja: {
    name: "ヒープメモリ",
    meaning: "関数の終了後も残せるメモリを動的に確保する領域です。",
    prompt: "{target} の確保と解放ごとにヒープ使用量を記録し文書を閉じたら元に戻るか確認してください。",
    task: "空の 16 バイトのヒープで 4、6 バイトを確保し、最初を解放して管理領域を除いた空きバイト数を返して",
  },
  es: {
    name: "Memoria dinámica",
    meaning: "Es una región de memoria dinámica que puede conservar datos tras el retorno de la función que los creó.",
    prompt: "Registra el heap en {target} tras cada reserva y liberación y verifica el nivel inicial al cerrar.",
    task: "En un heap vacío de 16 bytes reserva 4 y 6 bytes, libera el primer bloque y devuelve los bytes libres sin contar sobrecostes",
  },
  ko: {
    name: "힙 메모리",
    meaning: "함수가 끝난 뒤에도 유지할 수 있는 메모리를 동적으로 할당하는 영역입니다.",
    prompt: "{target} 힙 할당과 해제량을 기록하고 문서를 닫으면 초기값으로 돌아오는지 확인해 주세요.",
    task: "빈 16바이트 힙에서 4바이트와 6바이트를 할당한 후 첫 블록을 해제하고 관리 비용을 무시한 빈 바이트 수를 반환해 줘",
  },
  fr: {
    name: "Mémoire du tas",
    meaning: "Cette zone accueille les allocations dynamiques qui peuvent survivre à la fonction qui les crée.",
    prompt: "Suis le tas en {target} à chaque allocation et vérifie le retour au niveau initial après fermeture.",
    task: "Dans un tas vide de 16 octets, alloue 4 et 6 octets, libère le premier bloc et renvoie les octets libres sans frais de gestion",
  },
  tags: "C C++ Rust Java Go malloc free dynamic allocation",
  related: ['memory-pool', 'memory-fragmentation', 'memory-alignment', 'pointer', 'stack', 'memory-mapping'],
  demo: () => {
    const heap = new Map()
    heap.set('first', 4)
    heap.set('second', 6)
    heap.delete('first')
    return 16 - [...heap.values()].reduce((used, size) => used + size, 0)
  },
  expected: 10,
} satisfies WordDefinition
