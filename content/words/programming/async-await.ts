import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 2,
  order: 3,
  en: {
    name: "Async/Await",
    meaning: "Pause an async function until a promise settles while other work can continue.",
    prompt: "Our {target} checkout shows NaN while prices load. Await the quote before multiplying and clear the spinner even if the request fails.",
    task: "Await a simulated price lookup that resolves to 12 and return the cost of 3 items",
  },
  zh: {
    name: "异步与等待",
    meaning: "异步函数等待 Promise 完成或失败时，其他任务仍能继续。",
    prompt: "{target} 结算页还没拿到单价就算总价，页面会闪一下 NaN。等查价完成再乘数量，查价失败也要关掉加载状态。",
    task: "等待模拟的异步查价返回单价 12，计算 3 件商品的总价",
  },
  ja: {
    name: "非同期処理",
    meaning: "非同期関数が Promise の完了を待つ間、ほかの処理を進められます。",
    prompt: "{target} の決済で単価を待って合計し、失敗時も読み込み表示を消してください。",
    task: "単価 12 を返す非同期の価格照会を模擬し、結果を待って 3 個分の合計を返す",
  },
  es: {
    name: "Async y await",
    meaning: "Mientras una función asíncrona espera a que se resuelva o rechace una promesa, otras tareas pueden avanzar.",
    prompt: "En {target} espera el precio antes de calcular y cierra el indicador incluso si falla.",
    task: "Espera una consulta simulada que devuelva un precio de 12 y calcula el coste de 3 artículos",
  },
  ko: {
    name: "비동기 처리",
    meaning: "비동기 함수가 프로미스 처리를 기다리는 동안 다른 작업을 진행할 수 있습니다.",
    prompt: "{target}에서 단가를 기다린 뒤 합계를 구하고 실패해도 로딩을 꺼 주세요.",
    task: "단가 12를 돌려주는 모의 가격 조회를 기다린 뒤 3개의 총액을 반환해 줘",
  },
  fr: {
    name: "Async et await",
    meaning: "Une fonction asynchrone peut attendre le dénouement d’une promesse pendant que les autres tâches avancent.",
    prompt: "En {target} attends le prix avant le calcul et ferme l’indicateur même en cas d’échec.",
    task: "Attends une consultation de prix simulée qui renvoie 12 et calcule le coût de 3 articles",
  },
  tags: "JavaScript TypeScript Python C# Rust Swift Dart Promise asynchronous concurrency",
  related: ['event-loop', 'non-blocking-i-o', 'streaming'],
  effect: [
    "The total is {value} only after the unit price arrives.",
    "等单价 12 返回，再乘以 3，得到总价 {value}。",
    "単価を待ってから合計 {value} を計算。",
    "Al recibir el precio se calcula {value}.",
    "단가를 받은 뒤 합계 {value}을 계산합니다.",
    "Le total {value} est calculé après réception du prix.",
  ],
  demo: async () => {
    const lookup = () => Promise.resolve(12)
    const price = await lookup()
    return price * 3
  },
  expected: 36,
} satisfies WordDefinition
