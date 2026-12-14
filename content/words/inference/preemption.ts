import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Preemption",
    meaning: "Temporarily suspend an active request to reclaim resources for other work.",
    prompt: "KV blocks are exhausted in our {target} scheduler. Pause a low-priority request, record the cache it freed and verify that resuming it never duplicates streamed tokens.",
    task: "free = 2 blocks · pause B (+4) · allocate 5",
  },
  zh: {
    name: "抢占",
    meaning: "临时暂停运行中的请求，把资源腾给其他工作。",
    prompt: "{target} 调度器的 KV 块用光了。先暂停低优先级请求，记录腾出了多少块，恢复后检查已发给用户的词元有没有重复。",
    task: "free = 2 blocks · pause B (+4) · allocate 5",
  },
  ja: {
    name: "プリエンプション",
    meaning: "実行中の要求を中断して資源を空けます。",
    prompt: "{target} で KV が不足したら低優先の処理を止め、解放量を記録し、再開後の二重出力を確認してください。",
    task: "free = 2 blocks · pause B (+4) · allocate 5",
  },
  es: {
    name: "Desalojo temporal",
    meaning: "Suspende una petición para recuperar recursos.",
    prompt: "En {target} se agotan los bloques KV. Pausa la petición de menor prioridad, registra lo liberado y comprueba que no se dupliquen tokens al reanudar.",
    task: "free = 2 blocks · pause B (+4) · allocate 5",
  },
  ko: {
    name: "선점",
    meaning: "실행 중인 요청을 잠시 멈춰 자원을 회수해요.",
    prompt: "{target}의 KV 블록 부족 시 낮은 우선순위 요청을 멈추고 해제된 양과 재개 후 토큰 중복을 확인해 주세요.",
    task: "free = 2 blocks · pause B (+4) · allocate 5",
  },
  fr: {
    name: "Préemption",
    meaning: "Suspend une requête pour récupérer des ressources.",
    prompt: "En {target} les blocs KV manquent. Suspends une requête secondaire, note les blocs libérés et contrôle les doublons à la reprise.",
    task: "free = 2 blocks · pause B (+4) · allocate 5",
  },
  tags: "llm python 推理引擎 大模型 eviction recompute memory pressure 抢占",
  related: ['continuous-batching', 'request-scheduler', 'token-budget'],
  demo: () => {
    const free = 2
    const paused = { id: 'B', blocks: 4 }
    const needed = 5
    return { paused: paused.id, remaining: free + paused.blocks - needed }
  },
  expected: { paused: 'B', remaining: 1 },
} satisfies WordDefinition
