import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 12,
  order: 42,
  en: {
    name: "Priority Inversion",
    meaning: "A high-priority task waits for a resource held by a lower-priority task. A third task can prolong the wait by interrupting the holder.",
    prompt: "A low-priority {target} worker holds a lock needed by a high-priority task. Trace the delay from medium tasks and compare with priority inheritance.",
    task: "H (3) waits on a lock held by L (1). M (2) is ready. Larger numbers win. Return who runs next before and after L inherits H’s priority",
  },
  zh: {
    name: "优先级反转",
    meaning: "高优先级任务被低优先级任务持有的资源阻塞。中优先级任务抢占资源持有者时，等待还会延长。",
    prompt: "{target} 高优先级任务在等低优先级任务释放锁。记录中优先级任务插队造成的延迟，对比启用优先级继承后有什么变化。",
    task: "H (3) 等待 L (1) 持有的锁，M (2) 已就绪，数值越大优先级越高。返回 L 继承 H 的优先级前后分别由谁先运行",
  },
  ja: {
    name: "優先度逆転",
    meaning: "優先度の高いタスクが、優先度の低いタスクが持つ資源を待ちます。中優先度のタスクが割り込むと待ち時間が延びます。",
    prompt: "{target} で中優先タスクの遅延を追い優先度継承の前後を比べてください。",
    task: "H (3) は L (1) のロックを待ち、M (2) は実行可能。数値が大きいほど優先し、L が H の優先度を継承する前後で次に走るタスクを返して",
  },
  es: {
    name: "Inversión de prioridades",
    meaning: "Una tarea de prioridad alta espera un recurso que retiene otra de prioridad baja. Una tercera puede alargar la espera al interrumpir a esta última.",
    prompt: "En {target} mide el retraso de tareas intermedias con y sin herencia de prioridad.",
    task: "H (3) espera el bloqueo de L (1) y M (2) está lista. Gana el número mayor. Devuelve quién se ejecuta antes y después de que L herede la prioridad de H",
  },
  ko: {
    name: "우선순위 역전",
    meaning: "우선순위가 높은 작업이 낮은 작업의 자원을 기다립니다. 중간 우선순위 작업이 자원을 가진 작업을 선점하면 대기가 길어집니다.",
    prompt: "{target}에서 중간 우선순위 작업의 지연을 추적해 우선순위 상속 전후를 비교해 주세요.",
    task: "H (3)는 L (1)의 잠금을 기다리고 M (2)은 준비됐어. 숫자가 클수록 우선일 때 L이 H의 우선순위를 상속하기 전과 후에 각각 누가 먼저 실행되는지 반환해 줘",
  },
  fr: {
    name: "Inversion de priorité",
    meaning: "Une tâche prioritaire attend une ressource détenue par une tâche moins prioritaire. Une troisième peut prolonger cette attente en interrompant la seconde.",
    prompt: "En {target} compare le retard causé par les tâches intermédiaires avec et sans héritage de priorité.",
    task: "H (3) attend le verrou de L (1) et M (2) est prête. Le plus grand nombre est prioritaire. Renvoie la prochaine tâche exécutée avant et après que L hérite de la priorité de H",
  },
  tags: "RTOS Linux real-time priority inheritance scheduler mutex concurrency",
  related: ['starvation', 'mutex', 'round-robin'],
  demo: () => {
    const high = 3
    const medium = 2
    const low = 1
    const choose = (ownerPriority = low) => ownerPriority > medium ? 'L' : 'M'
    return [choose(low), choose(high)]
  },
  expected: ['M', 'L'],
} satisfies WordDefinition
