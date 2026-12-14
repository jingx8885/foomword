import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 3,
  order: 33,
  en: {
    name: "Event Loop",
    meaning: "The runtime schedules callbacks. Promise reactions wait for the current synchronous work to finish.",
    prompt: "A completed Promise callback runs after our {target} render log. Trace synchronous work and microtasks in order and move the dependent render after the data arrives.",
    task: "Log \"start\", queue a resolved promise to log \"then\", log \"end\" synchronously and return the execution order",
  },
  zh: {
    name: "事件循环",
    meaning: "运行时调度回调，Promise 的回调会等当前同步代码执行完再运行。",
    prompt: "{target} 页面日志里数据明明已就绪，渲染却先跑了。按顺序列出同步代码和微任务，把依赖数据的渲染放到回调完成后。",
    task: "记录 \"start\"，用已完成的 Promise 排队记录 \"then\"，同步记录 \"end\"，返回执行顺序",
  },
  ja: {
    name: "イベントループ",
    meaning: "実行環境がコールバックを順に処理します。Promise の反応は同期処理が終わるまで待ちます。",
    prompt: "{target} で同期処理とマイクロタスクを追い、データ取得後に描画してください。",
    task: "\"start\" を記録し、解決済みの Promise に \"then\" の記録を予約してから同期的に \"end\" を記録し、実行順を返す",
  },
  es: {
    name: "Bucle de eventos",
    meaning: "El entorno programa las funciones de retorno. Las reacciones de las promesas esperan a que termine el trabajo síncrono.",
    prompt: "Traza tareas síncronas y microtareas en {target} y renderiza tras recibir los datos.",
    task: "Registra \"start\", programa \"then\" con una promesa ya resuelta, registra \"end\" de forma síncrona y devuelve el orden de ejecución",
  },
  ko: {
    name: "이벤트 루프",
    meaning: "런타임이 콜백을 처리합니다. 프로미스 콜백은 현재 동기 작업이 끝난 뒤 실행됩니다.",
    prompt: "{target}의 동기 작업과 마이크로태스크 순서를 추적하고 데이터 도착 후 렌더링해 주세요.",
    task: "\"start\"를 기록하고 이행된 프로미스로 \"then\" 기록을 예약한 다음 동기적으로 \"end\"를 기록하고 실행 순서를 반환해 줘",
  },
  fr: {
    name: "Boucle d’événements",
    meaning: "Le moteur planifie les rappels. Les réactions aux promesses attendent la fin du travail synchrone.",
    prompt: "Trace le code synchrone et les microtâches en {target} puis affiche après réception des données.",
    task: "Enregistre \"start\", programme \"then\" avec une promesse déjà résolue, enregistre \"end\" de façon synchrone et renvoie l’ordre d’exécution",
  },
  tags: "JavaScript TypeScript Node.js async microtask Promise runtime",
  related: ['async-await', 'non-blocking-i-o', 'streaming'],
  demo: async () => {
    const log = ['start']
    const pending = Promise.resolve().then(() => log.push('then'))
    log.push('end')
    await pending
    return log
  },
  expected: ['start', 'end', 'then'],
} satisfies WordDefinition
