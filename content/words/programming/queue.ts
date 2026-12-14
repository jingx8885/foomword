import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 6,
  order: 15,
  en: {
    name: "Queue",
    meaning: "Process items in arrival order so the first to enter is the first to leave.",
    prompt: "The {target} print spooler sorts by job ID. Process jobs FIFO instead and keep the remaining queue intact if printing pauses.",
    task: "Enqueue print jobs 8, 3 and 5 in order and return the first two jobs removed",
  },
  zh: {
    name: "队列",
    meaning: "按照到达顺序处理元素，最先进入的最先离开。",
    prompt: "{target} 打印服务现在按编号抢顺序。改成先来先打，暂停后还没打印的任务顺序不能乱。",
    task: "依次将打印任务 8、3、5 入队，返回前两个出队的任务",
  },
  ja: {
    name: "キュー",
    meaning: "到着順に処理し、最初に入れた要素を最初に取り出します。",
    prompt: "{target} の印刷を先着順にして停止中も残りの順を保ってください。",
    task: "印刷ジョブ 8、3、5 を順に入れ、最初に取り出す 2 件を返す",
  },
  es: {
    name: "Cola",
    meaning: "Procesa los elementos por orden de llegada. El primero en entrar es el primero en salir.",
    prompt: "En {target} imprime por llegada y conserva la cola al pausar.",
    task: "Encola las tareas de impresión 8, 3 y 5 en orden y devuelve las dos primeras que salgan",
  },
  ko: {
    name: "큐",
    meaning: "도착한 순서대로 처리하므로 먼저 들어온 항목이 먼저 나갑니다.",
    prompt: "{target} 프린터에서 도착순으로 처리하고 일시 정지 후에도 순서를 유지해 주세요.",
    task: "인쇄 작업 8, 3, 5를 순서대로 넣고 처음 두 번 꺼낸 작업을 반환해 줘",
  },
  fr: {
    name: "File d’attente",
    meaning: "Les éléments sont traités par ordre d’arrivée. Le premier entré est le premier sorti.",
    prompt: "En {target} imprime par ordre d’arrivée et conserve la file pendant une pause.",
    task: "Mets les impressions 8, 3 et 5 en file dans cet ordre et renvoie les deux premières sorties",
  },
  tags: "FIFO Python deque Java JavaScript data structure scheduling",
  related: ['breadth-first-search', 'pathfinding', 'a-star-search', 'ring-buffer', 'pipe'],
  demo: () => {
    const jobs = []
    jobs.push(8, 3, 5)
    return [jobs.shift(), jobs.shift()]
  },
  expected: [8, 3],
} satisfies WordDefinition
