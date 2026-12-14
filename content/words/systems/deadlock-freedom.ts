import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 2,
  order: 38,
  en: {
    name: "Deadlock Freedom",
    meaning: "Tasks never become permanently stuck waiting on each other. A common lock order prevents cycles.",
    prompt: "Transfers in {target} acquire two locks in opposite orders. Enforce one ascending lock order in every path and test simultaneous reverse transfers.",
    task: "Prevent circular waits by rewriting lock requests [2,1] and [1,2] to follow ascending lock ID order. Return both sequences",
  },
  zh: {
    name: "无死锁性",
    meaning: "任务不会因相互等待而永久阻塞。统一加锁顺序可以避免循环等待。",
    prompt: "{target} 双向调拨两边拿锁顺序相反。所有路径统一按锁编号升序获取，再测同时正反向调拨。",
    task: "将加锁请求 [2,1] 和 [1,2] 改为按锁编号升序获取，防止循环等待，返回两个序列",
  },
  ja: {
    name: "デッドロック回避性",
    meaning: "タスクが互いを待って永遠に停止しない性質です。ロックの順序を統一すると循環待ちを防げます。",
    prompt: "{target} の全経路でロックを番号順に取り逆方向の同時転送を試してください。",
    task: "循環待ちを防ぐためロック要求 [2,1] と [1,2] を ID の昇順に並べ直し、両方の列を返して",
  },
  es: {
    name: "Ausencia de interbloqueos",
    meaning: "Las tareas no quedan bloqueadas para siempre esperándose entre sí. Un orden común de bloqueo evita ciclos.",
    prompt: "Adquiere bloqueos en orden ascendente en {target} y prueba transferencias opuestas simultáneas.",
    task: "Evita esperas circulares ordenando las solicitudes de bloqueo [2,1] y [1,2] por ID ascendente y devuelve ambas secuencias",
  },
  ko: {
    name: "교착 상태 방지",
    meaning: "작업들이 서로를 기다리며 영원히 멈추지 않는 성질입니다. 잠금 순서를 통일하면 순환 대기를 막을 수 있습니다.",
    prompt: "{target}에서 번호순으로 잠금을 잡고 양방향 동시 이동을 검사해 주세요.",
    task: "순환 대기를 막기 위해 잠금 요청 [2,1]과 [1,2]를 잠금 ID 오름차순으로 바꾼 두 순서를 반환해 줘",
  },
  fr: {
    name: "Absence d’interblocage",
    meaning: "Les tâches ne restent jamais bloquées à s’attendre mutuellement. Un ordre commun de verrouillage évite les cycles.",
    prompt: "En {target} impose les verrous par ordre croissant et teste deux transferts opposés simultanés.",
    task: "Évite les attentes circulaires en réordonnant les demandes de verrous [2,1] et [1,2] par identifiant croissant. Renvoie les deux séquences",
  },
  tags: "concurrency lock ordering mutex C++ Rust Java Go progress",
  related: ['race-condition', 'deadlock', 'liveness'],
  demo: () => {
    const requests = [[2, 1], [1, 2]]
    return requests.map(locks => [...locks].sort((left, right) => left - right))
  },
  expected: [[1, 2], [1, 2]],
} satisfies WordDefinition
