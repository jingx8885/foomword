import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 9,
  order: 43,
  en: {
    name: "RTOS",
    meaning: "A real-time operating system schedules tasks to meet timing constraints such as deadlines.",
    prompt: "Analyze the {target} real-time task log by comparing completion times with deadlines. Report missed tasks and worst lateness separately.",
    task: "In an RTOS simulation, tasks A,B,C finish at [4,9,12] ms with deadlines [5,8,12] ms. List tasks that finish late",
  },
  zh: {
    name: "实时操作系统",
    meaning: "实时操作系统调度任务，让任务能满足截止时间等时序要求。",
    prompt: "用 {target} 分析实时任务记录。逐个对照完成时间和截止时间，列出超时任务和最坏迟到时长。",
    task: "模拟实时系统任务 A、B、C，完成时刻为 [4,9,12] ms，截止时刻为 [5,8,12] ms，列出超时任务",
  },
  ja: {
    name: "リアルタイム OS",
    meaning: "期限などの時間制約を満たすようにタスクをスケジュールする OS です。",
    prompt: "{target} で完了と期限を比較し遅れたタスクと最大遅延を示してください。",
    task: "タスク A,B,C の完了時刻が [4,9,12] ms、期限が [5,8,12] ms の模擬 RTOS で期限を過ぎたタスクを列挙して",
  },
  es: {
    name: "Sistema operativo de tiempo real",
    meaning: "Un sistema operativo de tiempo real planifica las tareas para cumplir sus plazos.",
    prompt: "En {target} compara finales y plazos y muestra tareas tardías y retraso máximo.",
    task: "En una simulación RTOS las tareas A,B,C terminan en [4,9,12] ms con límites [5,8,12] ms. Lista las que terminan tarde",
  },
  ko: {
    name: "실시간 운영체제",
    meaning: "실시간 운영체제는 마감 시간 같은 시간 제약을 지키도록 작업을 배정합니다.",
    prompt: "{target}로 완료 시각과 마감을 비교해 초과 작업과 최대 지각을 알려 주세요.",
    task: "RTOS 시뮬레이션에서 A,B,C의 완료 시각이 [4,9,12] ms, 마감이 [5,8,12] ms일 때 늦게 끝난 작업을 나열해 줘",
  },
  fr: {
    name: "Système d’exploitation temps réel",
    meaning: "Un système temps réel planifie les tâches pour respecter leurs contraintes de temps.",
    prompt: "En {target} compare fins et échéances puis rapporte les tâches en retard et le maximum.",
    task: "Dans une simulation RTOS, les tâches A,B,C finissent à [4,9,12] ms avec les échéances [5,8,12] ms. Liste les tâches en retard",
  },
  tags: "FreeRTOS real time operating system task scheduling embedded C Rust",
  related: ['interrupt', 'watchdog-timer'],
  demo: () => {
    const deadlines = [5, 8, 12]
    const finished = [4, 9, 12]
    return ['A', 'B', 'C'].filter((_task, index) => finished[index] > deadlines[index])
  },
  expected: ['B'],
} satisfies WordDefinition
