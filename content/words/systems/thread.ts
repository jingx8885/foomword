import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 1,
  order: 24,
  en: {
    name: "Thread",
    meaning: "A stream of execution within a process shares memory with other threads in that process.",
    prompt: "Combine results from two {target} threads into a shared total. Wait for both to finish and verify repeated runs produce the same count.",
    task: "Simulate two threads adding 2 and 3 in sequence to one shared counter starting at 0 and return the count after each update",
  },
  zh: {
    name: "线程",
    meaning: "进程中的一条执行流，与同进程中的其他线程共享内存。",
    prompt: "{target} 两个线程把结果汇总到同一个计数器。等它们都结束再读取，重复运行确认总数稳定。",
    task: "模拟两个线程依次给初值为 0 的共享计数器加 2 和 3，返回每次更新后的值",
  },
  ja: {
    name: "スレッド",
    meaning: "同じプロセスの他のスレッドとメモリを共有する実行の流れです。",
    prompt: "{target} で両スレッドの終了後に合計を読み再現性を確認してください。",
    task: "共有カウンター 0 に 2 スレッドが順番に 2、3 を加える処理を模擬し、各更新後の値を返して",
  },
  es: {
    name: "Hilo",
    meaning: "Un flujo de ejecución comparte memoria con otros hilos del mismo proceso.",
    prompt: "En {target} espera a ambos hilos y verifica el mismo total en varias ejecuciones.",
    task: "Simula dos hilos que suman en orden 2 y 3 a un contador compartido desde 0 y devuelve el valor tras cada cambio",
  },
  ko: {
    name: "스레드",
    meaning: "같은 프로세스의 다른 스레드와 메모리를 공유하는 실행 흐름입니다.",
    prompt: "{target} 두 스레드 종료를 기다려 반복 실행 시 합계가 같은지 확인해 주세요.",
    task: "두 스레드가 공유 카운터 0에 차례로 2와 3을 더할 때 각 갱신 후 값을 반환해 줘",
  },
  fr: {
    name: "Fil d’exécution",
    meaning: "Un fil d’exécution partage la mémoire avec les autres fils du même processus.",
    prompt: "En {target} attends la fin des deux threads et contrôle la stabilité du total.",
    task: "Simule deux fils ajoutant successivement 2 et 3 à un compteur commun partant de 0 et renvoie sa valeur après chaque mise à jour",
  },
  tags: "C C++ Rust Java POSIX pthread concurrency shared memory",
  related: ['process', 'context-switch', 'round-robin'],
  demo: () => {
    const shared = { count: 0 }
    return [2, 3].map(amount => {
      shared.count += amount
      return shared.count
    })
  },
  expected: [2, 5],
} satisfies WordDefinition
