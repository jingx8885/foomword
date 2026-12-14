import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 9,
  order: 25,
  en: {
    name: "Context Switch",
    meaning: "Save the running task’s execution state and restore another task’s saved state.",
    prompt: "The {target} scheduler resumes tasks from the wrong counter. Save outgoing state before restoring the incoming task and test A → B → A.",
    task: "Simulate switching from task A with a live counter of 12 to B saved at 40. Advance B by 1 and switch back. Return both saved counts",
  },
  zh: {
    name: "上下文切换",
    meaning: "保存当前任务的执行状态，再恢复另一个任务之前保存的状态。",
    prompt: "{target} 调度模拟器切回任务后计数错了。先保存当前状态，再恢复下个任务，测 A → B → A。",
    task: "模拟任务 A 计数为 12 时切换到保存值为 40 的 B，将 B 加 1 后切回 A，返回两者保存的计数",
  },
  ja: {
    name: "コンテキストスイッチ",
    meaning: "実行中のタスクの状態を保存し、別のタスクの状態を復元します。",
    prompt: "{target} の切替で現在値を保存後に次を復元し A → B → A を試してください。",
    task: "カウンター 12 の A から保存値 40 の B に切り替え、B を 1 進めて A に戻し、両方の保存値を返して",
  },
  es: {
    name: "Cambio de contexto",
    meaning: "Guarda el estado de la tarea activa y restaura el de otra.",
    prompt: "Guarda el estado saliente en {target} antes de restaurar el siguiente y prueba A → B → A.",
    task: "Cambia de A con contador 12 a B guardada en 40. Avanza B en 1, vuelve a A y devuelve ambos valores guardados",
  },
  ko: {
    name: "문맥 교환",
    meaning: "실행하던 작업의 상태를 저장하고 다른 작업의 상태를 복원합니다.",
    prompt: "{target}에서 현재 상태를 저장한 뒤 다음 상태를 복원해 A → B → A를 시험해 주세요.",
    task: "카운터가 12인 A에서 저장값이 40인 B로 전환하고 B를 1 진행한 뒤 A로 돌아와 두 저장값을 반환해 줘",
  },
  fr: {
    name: "Changement de contexte",
    meaning: "On sauvegarde l’état de la tâche courante et on restaure celui d’une autre.",
    prompt: "En {target} sauvegarde l’état sortant avant restauration et teste A → B → A.",
    task: "Passe de A au compteur 12 à B sauvegardée à 40, avance B de 1 et reviens à A. Renvoie les deux valeurs sauvegardées",
  },
  tags: "Linux OS scheduler CPU register C Assembly task",
  related: ['process', 'thread', 'round-robin'],
  demo: () => {
    const saved = [0, 40]
    let counter = 12
    saved[0] = counter
    counter = saved[1]
    counter++
    saved[1] = counter
    counter = saved[0]
    return [counter, saved[1]]
  },
  expected: [12, 41],
} satisfies WordDefinition
