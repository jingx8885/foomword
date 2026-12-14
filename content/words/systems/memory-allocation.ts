import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Memory Allocation",
    meaning: "Reserve a region of memory for later use.",
    prompt: "Give the {target} parser a fixed memory budget. Reject allocations that exceed remaining space and leave the previous state intact on failure.",
    task: "pool 64 B · allocate [16,32,24,8] B · no release",
  },
  zh: {
    name: "内存分配",
    meaning: "为后续存放数据预留一段可用内存。",
    prompt: "给 {target} 解析器设个固定内存预算。分配前检查剩余空间，不够就返回失败，已经分配的记录不能被破坏。",
    task: "pool 64 B · allocate [16,32,24,8] B · no release",
  },
  ja: {
    name: "メモリ割り当て",
    meaning: "データ用の記憶領域を確保します。",
    prompt: "{target} で上限を超す割り当てを断り、失敗時は既存の状態を保ってください。",
    task: "pool 64 B · allocate [16,32,24,8] B · no release",
  },
  es: {
    name: "Asignación de memoria",
    meaning: "Reserva memoria para guardar datos.",
    prompt: "En {target} limita la memoria del analizador y conserva el estado si una reserva falla.",
    task: "pool 64 B · allocate [16,32,24,8] B · no release",
  },
  ko: {
    name: "메모리 할당",
    meaning: "데이터를 담을 메모리 영역을 확보해요.",
    prompt: "{target} 파서의 메모리 한도를 지키고 실패하면 이전 상태를 유지해 주세요.",
    task: "pool 64 B · allocate [16,32,24,8] B · no release",
  },
  fr: {
    name: "Allocation mémoire",
    meaning: "Réserve une zone pour les données.",
    prompt: "Limite la mémoire de l’analyseur en {target} et conserve son état en cas d’échec.",
    task: "pool 64 B · allocate [16,32,24,8] B · no release",
  },
  tags: "malloc free allocator c rust 内存分配",
  related: ['stack', 'heap', 'ownership'],
  demo: () => {
    const capacity = 64
    let used = 0
    return [16,32,24,8].map(size => {
      if (used+size>capacity) return false
      used += size
      return true
    })
  },
  expected: [true,true,false,true],
} satisfies WordDefinition
