import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 3,
  order: 4,
  en: {
    name: "API",
    meaning: "An agreed way for programs to request data or actions from each other.",
    task: "Mock GET /items/2 for items 1=pen and 2=book and return the status and item name",
  },
  zh: {
    name: "应用程序接口",
    meaning: "程序之间约定好的调用方式，用来获取数据或请求执行操作。",
    task: "已知商品 1=pen、2=book，模拟 GET /items/2，返回状态码和商品名",
  },
  ja: {
    name: "アプリケーション・プログラミング・インターフェース",
    meaning: "プログラム同士でデータや処理を要求するための取り決めです。",
    task: "商品 1=pen、2=book として GET /items/2 を模擬し、ステータスと商品名を返す",
  },
  es: {
    name: "Interfaz de programación",
    meaning: "Define cómo un programa puede pedir datos o acciones a otro.",
    task: "Simula GET /items/2 con los productos 1=pen y 2=book y devuelve el estado y el nombre",
  },
  ko: {
    name: "응용 프로그램 인터페이스",
    meaning: "프로그램끼리 데이터나 작업을 요청하는 방법에 대한 약속입니다.",
    task: "상품 1=pen, 2=book으로 GET /items/2 요청을 모의 실행하고 상태 코드와 상품명을 반환해 줘",
  },
  fr: {
    name: "Interface de programmation",
    meaning: "Elle définit comment un programme demande des données ou une action à un autre.",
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
