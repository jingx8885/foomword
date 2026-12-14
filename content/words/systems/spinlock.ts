import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 7,
  order: 50,
  en: {
    name: "Spinlock",
    meaning: "A waiting thread repeatedly tries to acquire a lock while staying active on the CPU.",
    prompt: "Measure how long the {target} worker spins before acquiring the lock. Cap the retry count and yield on long waits instead of consuming a whole core.",
    task: "Simulate lock attempts with availability [false,false,true,true]. Return the number of attempts through the first success",
  },
  zh: {
    name: "自旋锁",
    meaning: "线程等待时保持运行，反复尝试获取锁。",
    prompt: "{target} 线程忙等时占满一个核心。记录拿到自旋锁前尝试了几次，超过上限就让出执行机会。",
    task: "用 [false,false,true,true] 模拟每次尝试时锁是否可用，返回直到首次成功为止的尝试次数",
  },
  ja: {
    name: "スピンロック",
    meaning: "待機中のスレッドは CPU 上で動き続け、繰り返しロック取得を試みます。",
    prompt: "{target} のスピン回数を測り、上限を超えたら実行権を譲ってください。",
    task: "各試行時のロックの空き状況を [false,false,true,true] とし、初回成功までの試行回数を返して",
  },
  es: {
    name: "Bloqueo de espera activa",
    meaning: "El hilo que espera sigue activo en la CPU e intenta adquirir el bloqueo repetidamente.",
    prompt: "En {target} cuenta intentos de espera activa y cede el procesador al alcanzar el límite.",
    task: "Simula intentos de bloqueo con disponibilidad [false,false,true,true] y devuelve el número de intentos hasta el primer éxito incluido",
  },
  ko: {
    name: "스핀락",
    meaning: "대기하는 스레드가 CPU에서 계속 실행되면서 반복해 잠금을 얻으려 합니다.",
    prompt: "{target} 스핀 시도 수를 기록하고 한도에 이르면 실행을 양보해 주세요.",
    task: "시도별 잠금 가능 여부가 [false,false,true,true]일 때 첫 성공까지의 시도 횟수를 반환해 줘",
  },
  fr: {
    name: "Verrou tournant",
    meaning: "Le fil en attente reste actif sur le processeur et tente de prendre le verrou en boucle.",
    prompt: "En {target} mesure les tentatives actives et cède le processeur au-delà du seuil.",
    task: "Simule des tentatives avec les disponibilités [false,false,true,true] et renvoie le nombre de tentatives jusqu’au premier succès inclus",
  },
  tags: "C C++ Rust Linux kernel busy waiting synchronization concurrency mutex",
  related: ['mutex', 'semaphore', 'atomic-operation'],
  demo: () => {
    const available = [false, false, true, true]
    let attempts = 0
    for (const acquired of available) {
      attempts++
      if (acquired) break
    }
    return attempts
  },
  expected: 3,
} satisfies WordDefinition
