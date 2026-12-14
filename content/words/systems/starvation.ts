import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 11,
  order: 41,
  en: {
    name: "Starvation",
    meaning: "One ready task can wait indefinitely while other tasks keep receiving resources.",
    prompt: "The {target} priority queue never runs background work. Track maximum wait and add aging so continuously ready jobs eventually receive a turn.",
    task: "A and B are always ready with fixed priorities 2 and 1. Run only the highest priority task each tick for 5 ticks and return both execution counts",
  },
  zh: {
    name: "饥饿",
    meaning: "一个就绪任务可能无限期等待，而其他任务不断获得资源。",
    prompt: "{target} 后台任务一直排不上。记录最长等待，为等待过久的任务逐步提优先级，确保最终能运行。",
    task: "A、B 始终就绪，固定优先级分别为 2、1。每轮只运行优先级数值最大的任务，模拟 5 轮，返回两个任务的运行次数",
  },
  ja: {
    name: "飢餓状態",
    meaning: "ほかのタスクに資源を取られ続け、実行可能なタスクが無期限に待たされます。",
    prompt: "{target} で最大待ち時間を記録し、長く待つタスクの優先度を上げてください。",
    task: "常に実行可能な A と B の優先度は 2 と 1 で固定。毎回数値の大きいほうだけを 5 回実行し、各タスクの実行回数を返して",
  },
  es: {
    name: "Inanición",
    meaning: "Una tarea lista puede esperar indefinidamente mientras otras siguen recibiendo recursos.",
    prompt: "En {target} mide la espera máxima y eleva gradualmente la prioridad de tareas postergadas.",
    task: "A y B siempre están listas con prioridades fijas 2 y 1. Durante 5 ciclos ejecuta solo la tarea con el número mayor y devuelve los dos recuentos",
  },
  ko: {
    name: "기아 상태",
    meaning: "다른 작업이 계속 자원을 차지해 준비된 작업이 무한정 기다릴 수 있습니다.",
    prompt: "{target} 최대 대기를 기록하고 오래 기다린 작업의 우선순위를 높여 주세요.",
    task: "항상 준비된 A와 B의 고정 우선순위는 2와 1이야. 숫자가 큰 작업만 매번 실행해 5회 후 두 작업의 실행 횟수를 반환해 줘",
  },
  fr: {
    name: "Famine",
    meaning: "Une tâche prête peut attendre indéfiniment pendant que les autres continuent de recevoir les ressources.",
    prompt: "En {target} mesure l’attente maximale et augmente la priorité des tâches oubliées.",
    task: "A et B sont toujours prêtes avec des priorités fixes de 2 et 1. Exécute uniquement la priorité numérique la plus élevée durant 5 cycles et renvoie les deux décomptes",
  },
  tags: "OS scheduling priority fairness concurrency CPU resources",
  related: ['priority-inversion', 'mutex', 'round-robin'],
  demo: () => {
    const priorities = [2, 1]
    const counts = [0, 0]
    for (let tick = 0; tick < 5; tick++) {
      const chosen = priorities.indexOf(Math.max(...priorities))
      counts[chosen]++
    }
    return counts
  },
  expected: [5, 0],
} satisfies WordDefinition
