import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 8,
  order: 31,
  en: {
    name: "Deadlock",
    meaning: "Tasks cannot proceed because each waits for a resource held by another task in the cycle.",
    prompt: "Our {target} workers freeze during transfers. Build a wait-for graph from the lock log and list any circular waits with task IDs.",
    task: "A holds lock 1 and needs 2. B holds 2 and needs 1. Check if they are waiting on each other with no timeout",
  },
  zh: {
    name: "死锁",
    meaning: "多个任务形成循环等待，各自持有对方需要的资源，导致谁都无法继续。",
    prompt: "{target} 任务在互相转移数据时卡住。按锁日志画等待关系，列出循环等待里的任务编号。",
    task: "A 持有锁 1 等锁 2，B 持有锁 2 等锁 1，没有超时，判断双方是否相互等待",
  },
  ja: {
    name: "デッドロック",
    meaning: "相手の保持する資源を待つ循環ができ、どのタスクも進めない状態です。",
    prompt: "{target} のロック記録から待機グラフを作り循環するタスクを示してください。",
    task: "A はロック 1 を持ち 2 を待ち、B は 2 を持ち 1 を待つ。タイムアウトなしで互いに待っているか判定して",
  },
  es: {
    name: "Interbloqueo",
    meaning: "Las tareas no avanzan porque cada una espera un recurso en poder de otra en el ciclo.",
    prompt: "Traza en {target} el grafo de espera de bloqueos y lista ciclos con sus tareas.",
    task: "A tiene el bloqueo 1 y pide el 2. B tiene el 2 y pide el 1. Comprueba si se esperan mutuamente sin plazo de espera",
  },
  ko: {
    name: "교착 상태",
    meaning: "각 작업이 다른 작업이 보유한 자원을 순환하며 기다려 진행할 수 없습니다.",
    prompt: "{target} 잠금 기록으로 대기 그래프를 만들고 순환하는 태스크를 찾아 주세요.",
    task: "A는 잠금 1을 들고 2를 요청하고 B는 2를 들고 1을 요청할 때 시간 제한 없이 서로 기다리는지 판정해 줘",
  },
  fr: {
    name: "Interblocage",
    meaning: "Les tâches se bloquent car chacune attend une ressource détenue par une autre dans le cycle.",
    prompt: "En {target} construis le graphe d’attente et liste les tâches de chaque cycle.",
    task: "A détient le verrou 1 et demande le 2. B détient le 2 et demande le 1. Vérifie si elles s’attendent mutuellement sans limite de temps",
  },
  tags: "C C++ Java Go OS lock mutex concurrency circular wait",
  related: ['race-condition', 'deadlock-freedom', 'liveness'],
  demo: () => {
    const first = { holds: 1, wants: 2 }
    const second = { holds: 2, wants: 1 }
    return first.wants === second.holds && second.wants === first.holds
  },
  expected: true,
} satisfies WordDefinition
