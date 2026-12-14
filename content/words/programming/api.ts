import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 3,
  order: 4,
  en: {
    name: "API",
    meaning: "An agreed way for programs to request data or actions from each other.",
    prompt: "Add GET /items/:id to the {target} catalog API. Return the product for a valid ID, 404 for a missing item and 400 for malformed IDs.",
    task: "Items: 1=pen, 2=book. Test GET /items/:id for 2, 9 and abc. Only positive integer IDs are valid.",
  },
  zh: {
    name: "应用程序接口",
    meaning: "程序之间约定好的调用方式，用来获取数据或请求执行操作。",
    prompt: "给 {target} 商品服务补 GET /items/:id。能查到就返回商品，商品不存在返回 404，编号格式不对返回 400。",
    task: "商品 1=pen、2=book。编号只接受正整数，分别用 2、9、abc 请求 GET /items/:id。",
  },
  ja: {
    name: "アプリケーション・プログラミング・インターフェース",
    meaning: "プログラム同士でデータや処理を要求するための取り決めです。",
    prompt: "{target} の商品 API で GET /items/:id を追加し、不在は 404、形式不正は 400 にしてください。",
    task: "商品 1=pen、2=book。正の整数のみを許可し、GET /items/:id を 2、9、abc で試す。",
  },
  es: {
    name: "Interfaz de programación",
    meaning: "Define cómo un programa puede pedir datos o acciones a otro.",
    prompt: "Añade GET /items/:id en {target}. Devuelve 404 si falta y 400 si el ID es inválido.",
    task: "Productos 1=pen, 2=book. GET /items/:id solo acepta enteros positivos. Prueba 2, 9 y abc.",
  },
  ko: {
    name: "응용 프로그램 인터페이스",
    meaning: "프로그램끼리 데이터나 작업을 요청하는 방법에 대한 약속입니다.",
    prompt: "{target}에 GET /items/:id를 추가해 누락은 404, 잘못된 ID는 400을 반환해 주세요.",
    task: "상품 1=pen, 2=book. 양의 정수만 허용하는 GET /items/:id에 2, 9, abc를 보내세요.",
  },
  fr: {
    name: "Interface de programmation",
    meaning: "Elle définit comment un programme demande des données ou une action à un autre.",
    prompt: "Ajoute GET /items/:id en {target}. Renvoie 404 si absent, 400 si l’ID est invalide.",
    task: "Articles 1=pen, 2=book. GET /items/:id accepte les entiers positifs. Tester 2, 9 et abc.",
  },
  tags: "REST HTTP endpoint JSON JavaScript Python Java Go Ruby PHP backend",
  related: ['middleware', 'serialization', 'validation', 'regular-expression'],
  demo: () => {
    const items = new Map([['1', 'pen'], ['2', 'book']])
    const get = (path = '') => {
      const id = path.split('/')[2]
      if (!/^[1-9]\d*$/.test(id)) return { status: 400 }
      const name = items.get(id)
      return name ? { status: 200, name } : { status: 404 }
    }
    return ['2', '9', 'abc'].map(id => get(`/items/${id}`))
  },
  expected: [{ status: 200, name: 'book' }, { status: 404 }, { status: 400 }],
  effect: [
    '2 returns book (200). 9 is valid but missing (404). abc is not an integer (400).',
    '2 查到 book（200）。9 格式正确但查无商品（404）。abc 不是整数，直接拒绝（400）。',
    '2 は book（200）、9 は形式が正しくても未登録（404）、abc は整数でないため拒否（400）。',
    '2 devuelve book (200). 9 es válido pero no existe (404). abc no es entero (400).',
    '2는 book을 반환합니다(200). 9는 유효하지만 상품이 없고(404), abc는 정수가 아닙니다(400).',
    '2 renvoie book (200). 9 est valide mais absent (404). abc n’est pas un entier (400).',
  ],
} satisfies WordDefinition
