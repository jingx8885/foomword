import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Request Scheduler",
    meaning: "Chooses which waiting or active requests run in the next iteration.",
    prompt: "Two slots just opened in our {target} engine. Use arrival order for equally ranked requests, skip cancelled ones and log why each remaining request waited.",
    task: "FCFS · C@7, A@1, B@2 · free slots = 2",
  },
  zh: {
    name: "请求调度器",
    meaning: "决定每一轮让哪些等待中或运行中的请求进入计算。",
    prompt: "{target} 引擎刚空出两个位置。同优先级按到达顺序选，已经取消的请求跳过，留下的请求记一下为什么还在等。",
    task: "FCFS · C@7, A@1, B@2 · free slots = 2",
  },
  ja: {
    name: "リクエストスケジューラ",
    meaning: "次の反復で実行する要求を選びます。",
    prompt: "{target} で空きが 2 枠あります。同順位なら到着順にし、取消済みを除いて待機理由を記録してください。",
    task: "FCFS · C@7, A@1, B@2 · free slots = 2",
  },
  es: {
    name: "Planificador de peticiones",
    meaning: "Elige las peticiones que se ejecutarán en el próximo turno.",
    prompt: "En {target} hay dos plazas. A igual prioridad usa el orden de llegada, omite canceladas y registra el motivo de espera.",
    task: "FCFS · C@7, A@1, B@2 · free slots = 2",
  },
  ko: {
    name: "요청 스케줄러",
    meaning: "다음 회차에서 실행할 요청을 골라요.",
    prompt: "{target} 엔진에 두 자리가 생겼어요. 우선순위가 같으면 도착순으로 고르고 취소 건은 제외해 대기 이유를 기록해 주세요.",
    task: "FCFS · C@7, A@1, B@2 · free slots = 2",
  },
  fr: {
    name: "Ordonnanceur de requêtes",
    meaning: "Choisit les requêtes exécutées au tour suivant.",
    prompt: "Deux places se libèrent en {target}. À priorité égale, suis l’ordre d’arrivée, ignore les annulations et explique les attentes.",
    task: "FCFS · C@7, A@1, B@2 · free slots = 2",
  },
  tags: "llm python 推理引擎 大模型 scheduling fifo fcfs waiting 调度器",
  related: ['continuous-batching', 'token-budget', 'preemption'],
  demo: () => {
    const queue = [{ id: 'C', at: 7 }, { id: 'A', at: 1 }, { id: 'B', at: 2 }]
    return queue.sort((left, right) => left.at - right.at).slice(0, 2).map(item => item.id)
  },
  expected: ['A','B'],
} satisfies WordDefinition
