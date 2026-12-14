import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 1,
  order: 37,
  en: {
    name: "Liveness",
    meaning: "A progress guarantee says that something good eventually happens, such as each accepted job finishing.",
    prompt: "At {target} worker shutdown compare accepted jobs with completed or cancelled jobs. List unfinished IDs without treating this single run as a proof of liveness.",
    task: "In a finished run, jobs [1,2,3] were accepted and [3,1] finished. Return the jobs missing a completion",
  },
  zh: {
    name: "活性",
    meaning: "保证某件期望的事最终发生，例如每个已接收的任务最终都会完成。",
    prompt: "{target} 任务队列关停时对照已接收、完成和取消的 ID。把一直没结束的列出来，单次跑完别当成活性证明。",
    task: "一次运行已经结束，接收了任务 [1,2,3]，完成列表为 [3,1]，返回没有完成记录的任务",
  },
  ja: {
    name: "活性",
    meaning: "受け付けた仕事がすべて完了するなど、望ましいことが最終的に起きるという保証です。",
    prompt: "{target} の終了時に未完了 ID を抽出し、単一実行を活性の証明としないでください。",
    task: "終了済みの実行で受け付けた仕事は [1,2,3]、完了した仕事は [3,1] です。完了記録のない仕事を返して",
  },
  es: {
    name: "Vivacidad",
    meaning: "Garantiza que algo deseado acabará sucediendo, por ejemplo que cada tarea aceptada termine.",
    prompt: "Al cerrar en {target} lista tareas pendientes sin confundir una ejecución con prueba de progreso.",
    task: "Una ejecución ya terminada aceptó las tareas [1,2,3] y completó [3,1]. Devuelve las tareas sin registro de finalización",
  },
  ko: {
    name: "활성",
    meaning: "수락한 작업이 모두 끝나는 것처럼 원하는 일이 언젠가 일어난다는 보장입니다.",
    prompt: "{target} 종료 시 미완료 ID를 찾되 한 실행으로 진행성을 증명하지 마세요.",
    task: "종료된 실행에서 작업 [1,2,3]을 받아 [3,1]을 완료했어. 완료 기록이 없는 작업을 반환해 줘",
  },
  fr: {
    name: "Vivacité",
    meaning: "Garantit qu’un événement attendu finira par se produire, par exemple la fin de chaque tâche acceptée.",
    prompt: "En {target} liste les tâches sans issue à l’arrêt sans conclure à une preuve de vivacité.",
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
