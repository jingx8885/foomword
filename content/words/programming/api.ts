import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 3,
  order: 4,
  en: {
    name: "API",
    meaning: "An agreed way for programs to request data or actions from each other.",
    prompt: "Add GET /items/:id to the {target} catalog API. Return the product for a valid ID, 404 for a missing item and 400 for malformed IDs.",
    task: "Mock GET /items/2 for items 1=pen and 2=book and return the status and item name",
  },
  zh: {
    name: "应用程序接口",
    meaning: "程序之间约定好的调用方式，用来获取数据或请求执行操作。",
    prompt: "给 {target} 商品服务补 GET /items/:id。能查到就返回商品，商品不存在返回 404，编号格式不对返回 400。",
    task: "已知商品 1=pen、2=book，模拟 GET /items/2，返回状态码和商品名",
  },
  ja: {
    name: "アプリケーション・プログラミング・インターフェース",
    meaning: "プログラム同士でデータや処理を要求するための取り決めです。",
    prompt: "{target} の商品 API で GET /items/:id を追加し、不在は 404、形式不正は 400 にしてください。",
    task: "商品 1=pen、2=book として GET /items/2 を模擬し、ステータスと商品名を返す",
  },
  es: {
    name: "Interfaz de programación",
    meaning: "Define cómo un programa puede pedir datos o acciones a otro.",
    prompt: "Añade GET /items/:id en {target}. Devuelve 404 si falta y 400 si el ID es inválido.",
    task: "Simula GET /items/2 con los productos 1=pen y 2=book y devuelve el estado y el nombre",
  },
  ko: {
    name: "응용 프로그램 인터페이스",
    meaning: "프로그램끼리 데이터나 작업을 요청하는 방법에 대한 약속입니다.",
    prompt: "{target}에 GET /items/:id를 추가해 누락은 404, 잘못된 ID는 400을 반환해 주세요.",
    task: "상품 1=pen, 2=book으로 GET /items/2 요청을 모의 실행하고 상태 코드와 상품명을 반환해 줘",
  },
  fr: {
    name: "Interface de programmation",
    meaning: "Elle définit comment un programme demande des données ou une action à un autre.",
    prompt: "Ajoute GET /items/:id en {target}. Renvoie 404 si absent, 400 si l’ID est invalide.",
    task: "Simule GET /items/2 avec les articles 1=pen et 2=book et renvoie le statut et le nom",
  },
  tags: "REST HTTP endpoint JSON JavaScript Python Java Go Ruby PHP backend",
  related: ['middleware', 'serialization', 'validation', 'regular-expression'],
  demo: () => {
    const items = new Map([['1', 'pen'], ['2', 'book']])
    const get = (path = '') => {
      const name = items.get(path.split('/')[2])
      return name ? { status: 200, name } : { status: 404 }
    }
    return get('/items/2')
  },
  expected: { status: 200, name: 'book' },
} satisfies WordDefinition
