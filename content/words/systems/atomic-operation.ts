import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 6,
  order: 29,
  en: {
    name: "Atomic Operation",
    meaning: "Other threads observe an indivisible operation as one step, with no partially updated state.",
    task: "Simulate compare-and-swap on 5, replacing 5 with 8 then attempting to replace 5 with 9. Return both success flags and the final value",
  },
  zh: {
    name: "原子操作",
    meaning: "其他线程看到的是不可分割的一步操作，看不到部分更新的中间状态。",
    task: "从 5 开始模拟比较并交换，先尝试将 5 换为 8，再将 5 换为 9，返回两次成功标志和最终值",
  },
  ja: {
    name: "アトミック操作",
    meaning: "他のスレッドには途中の状態が見えず、一つの操作として観測されます。",
    task: "初期値 5 に比較交換で 5 から 8、次に 5 から 9 への変更を試し、両方の成否と最終値を返して",
  },
  es: {
    name: "Operación atómica",
    meaning: "Otros hilos perciben un único paso indivisible sin estados parcialmente actualizados.",
    task: "Con valor inicial 5 prueba dos operaciones de comparación e intercambio, de 5 a 8 y de 5 a 9. Devuelve ambos indicadores de éxito y el valor final",
  },
  ko: {
    name: "원자적 연산",
    meaning: "다른 스레드에는 중간 상태 없이 한 단계로 보이는 연산입니다.",
    task: "초깃값 5에서 비교 후 교환으로 5를 8로, 이어서 5를 9로 바꾸려고 시도하고 두 성공 여부와 최종값을 반환해 줘",
  },
  fr: {
    name: "Opération atomique",
    meaning: "Les autres fils voient une étape indivisible sans mise à jour partielle.",
    task: "En partant de 5, tente deux échanges conditionnels de 5 à 8 puis de 5 à 9. Renvoie les deux indicateurs de réussite et la valeur finale",
  },
  tags: "CAS C++ Rust Go Java concurrency synchronization atomic compare exchange",
  related: ['mutex', 'semaphore', 'spinlock'],
  demo: () => {
    let value = 5
    function compareAndSwap(expected = 0, next = 0) {
      if (value !== expected) return false
      value = next
      return true
    }
    return [compareAndSwap(5, 8), compareAndSwap(5, 9), value]
  },
  expected: [true, false, 8],
} satisfies WordDefinition
