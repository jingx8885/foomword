import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 1,
  order: 37,
  en: {
    name: "Liveness",
    meaning: "A progress guarantee says that something good eventually happens, such as each accepted job finishing.",
    task: "In a finished run, jobs [1,2,3] were accepted and [3,1] finished. Return the jobs missing a completion",
  },
  zh: {
    name: "活性",
    meaning: "保证某件期望的事最终发生，例如每个已接收的任务最终都会完成。",
    task: "一次运行已经结束，接收了任务 [1,2,3]，完成列表为 [3,1]，返回没有完成记录的任务",
  },
  ja: {
    name: "活性",
    meaning: "受け付けた仕事がすべて完了するなど、望ましいことが最終的に起きるという保証です。",
    task: "終了済みの実行で受け付けた仕事は [1,2,3]、完了した仕事は [3,1] です。完了記録のない仕事を返して",
  },
  es: {
    name: "Vivacidad",
    meaning: "Garantiza que algo deseado acabará sucediendo, por ejemplo que cada tarea aceptada termine.",
    task: "Una ejecución ya terminada aceptó las tareas [1,2,3] y completó [3,1]. Devuelve las tareas sin registro de finalización",
  },
  ko: {
    name: "활성",
    meaning: "수락한 작업이 모두 끝나는 것처럼 원하는 일이 언젠가 일어난다는 보장입니다.",
    task: "종료된 실행에서 작업 [1,2,3]을 받아 [3,1]을 완료했어. 완료 기록이 없는 작업을 반환해 줘",
  },
  fr: {
    name: "Vivacité",
    meaning: "Garantit qu’un événement attendu finira par se produire, par exemple la fin de chaque tâche acceptée.",
    task: "Une exécution terminée a accepté les tâches [1,2,3] et achevé [3,1]. Renvoie les tâches sans trace de fin",
  },
  tags: "concurrency distributed systems progress temporal logic formal verification",
  related: ['race-condition', 'deadlock', 'deadlock-freedom'],
  demo: () => {
    const accepted = [1, 2, 3]
    const finished = new Set([3, 1])
    return accepted.filter(job => !finished.has(job))
  },
  expected: [2],
} satisfies WordDefinition
