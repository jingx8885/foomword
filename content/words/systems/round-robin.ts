import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 10,
  order: 26,
  en: {
    name: "Round Robin",
    meaning: "Give each ready task a fixed time slice, rotating unfinished tasks to the back of the queue.",
    prompt: "Give each ready task one tick in the {target} scheduler. Requeue unfinished jobs at the back and remove completed jobs immediately.",
    task: "Tasks A and B need 3 and 2 ticks. Run A first with one tick per turn and return the execution order",
  },
  zh: {
    name: "时间片轮转",
    meaning: "每个就绪任务依次运行一个时间片，未完成的任务回到队尾。",
    prompt: "{target} 调度器每次给就绪任务一个时间片。没做完就排到队尾，完成后立即移除。",
    task: "任务 A 和 B 分别需要 3 和 2 个时钟周期，从 A 开始，每轮一个周期，返回执行顺序",
  },
  ja: {
    name: "ラウンドロビン",
    meaning: "実行待ちのタスクに一定時間ずつ割り当て、終わらなければ列の末尾に戻します。",
    prompt: "{target} で各タスクを 1 刻みずつ実行し未完了だけ末尾に戻してください。",
    task: "A は 3 ティック、B は 2 ティック必要。A から 1 ティックずつ交代して実行順を返して",
  },
  es: {
    name: "Planificación por turnos",
    meaning: "Cada tarea lista recibe un intervalo fijo y, si no termina, vuelve al final de la cola.",
    prompt: "En {target} da un turno por tarea y devuelve solo las pendientes al final.",
    task: "A necesita 3 ciclos y B necesita 2. Empieza por A con un ciclo por turno y devuelve el orden de ejecución",
  },
  ko: {
    name: "라운드 로빈",
    meaning: "준비된 작업에 같은 시간을 주고 끝나지 않은 작업을 대기열 뒤로 보냅니다.",
    prompt: "{target} 태스크에 한 틱씩 주고 미완료만 대기열 끝에 넣어 주세요.",
    task: "A는 3틱, B는 2틱이 필요할 때 A부터 한 틱씩 번갈아 실행하고 실행 순서를 반환해 줘",
  },
  fr: {
    name: "Ordonnancement circulaire",
    meaning: "Chaque tâche prête reçoit une tranche fixe et revient en fin de file si elle reste inachevée.",
    prompt: "En {target} accorde un tick par tâche et replace seulement les tâches inachevées à la fin.",
    task: "A demande 3 cycles et B en demande 2. Commence par A avec un cycle par tour et renvoie l’ordre d’exécution",
  },
  tags: "OS CPU Linux scheduler time slice fairness",
  related: ['process', 'thread', 'context-switch', 'starvation', 'priority-inversion', 'mutex'],
  demo: () => {
    const tasks = [{ id: 'A', left: 3 }, { id: 'B', left: 2 }]
    const order = []
    while (tasks.length) {
      const [task] = tasks.splice(0, 1)
      order.push(task.id)
      if (--task.left > 0) tasks.push(task)
    }
    return order
  },
  expected: ['A', 'B', 'A', 'B', 'A'],
} satisfies WordDefinition
