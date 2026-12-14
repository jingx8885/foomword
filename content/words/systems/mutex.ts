import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 3,
  order: 27,
  en: {
    name: "Mutex",
    meaning: "Only one thread at a time may hold the lock and enter the protected section.",
    task: "Simulate A and B trying an unlocked mutex in order. A then releases it and B retries. Return success flags for all three attempts",
  },
  zh: {
    name: "互斥锁",
    meaning: "一次只允许一个线程持锁并进入受保护的临界区。",
    task: "模拟 A、B 先后尝试获取初始空闲的互斥锁，A 释放后 B 再试，返回三次尝试的成功标志",
  },
  ja: {
    name: "ミューテックス",
    meaning: "ロックを取得して保護領域に入れるスレッドは同時に一つだけです。",
    task: "空いたロックを A、B の順で試し、A が解放後に B が再試行する。3 回の成否を返して",
  },
  es: {
    name: "Bloqueo de exclusión mutua",
    meaning: "Solo un hilo a la vez puede poseer el bloqueo y entrar en la sección protegida.",
    task: "A y B intentan en orden tomar un mutex libre. A lo libera y B vuelve a intentarlo. Devuelve los tres indicadores de éxito",
  },
  ko: {
    name: "뮤텍스",
    meaning: "한 번에 스레드 하나만 잠금을 얻고 보호 영역에 들어갈 수 있습니다.",
    task: "비어 있는 뮤텍스를 A와 B가 차례로 요청한 뒤 A가 해제하고 B가 다시 요청할 때 세 시도의 성공 여부를 반환해 줘",
  },
  fr: {
    name: "Verrou d’exclusion mutuelle",
    meaning: "Un seul fil à la fois peut détenir le verrou et entrer dans la section protégée.",
    task: "A puis B essaient de prendre un verrou libre. A le libère puis B réessaie. Renvoie les trois indicateurs de réussite",
  },
  tags: "C++ Rust Go Java POSIX threads lock concurrency critical section",
  related: ['semaphore', 'spinlock', 'atomic-operation', 'starvation', 'priority-inversion', 'round-robin'],
  demo: () => {
    let owner = ''
    function tryLock(name = '') {
      if (owner) return false
      owner = name
      return true
    }
    const attempts = [tryLock('A'), tryLock('B')]
    if (owner === 'A') owner = ''
    return [...attempts, tryLock('B')]
  },
  expected: [true, false, true],
} satisfies WordDefinition
