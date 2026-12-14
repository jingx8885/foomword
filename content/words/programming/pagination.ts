import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 9,
  order: 19,
  en: {
    name: "Pagination",
    meaning: "Split a long list into smaller pages so the client can request just one at a time.",
    task: "Return page 2 of [10,20,30,40,50] with two items per page, starting at page 1",
  },
  zh: {
    name: "分页",
    meaning: "将长列表拆成多页，客户端一次只需要请求一页。",
    task: "将 [10,20,30,40,50] 每页分 2 项，页码从 1 开始，返回第 2 页",
  },
  ja: {
    name: "ページ分割",
    meaning: "長い一覧を小さなページに分けて 1 ページずつ取得できるようにします。",
    task: "[10,20,30,40,50] を 1 ページ 2 件、先頭を 1 ページ目として 2 ページ目を返す",
  },
  es: {
    name: "Paginación",
    meaning: "Divide una lista larga en páginas pequeñas que pueden solicitarse por separado.",
    task: "Devuelve la página 2 de [10,20,30,40,50] con 2 elementos por página, empezando en la página 1",
  },
  ko: {
    name: "페이지 나누기",
    meaning: "긴 목록을 작은 페이지로 나누어 한 페이지씩 요청할 수 있게 합니다.",
    task: "[10,20,30,40,50]을 페이지당 2개씩 나누고 1페이지부터 세어 2페이지를 반환해 줘",
  },
  fr: {
    name: "Pagination",
    meaning: "Découpe une longue liste en petites pages que le client peut demander séparément.",
    task: "Renvoie la page 2 de [10,20,30,40,50] avec 2 éléments par page en commençant à la page 1",
  },
  tags: "SQL REST JavaScript Django LIMIT OFFSET database backend",
  related: ['crud', 'sql-join', 'database-index', 'transaction'],
  demo: () => {
    const page = 2
    const size = 2
    const offset = (page - 1) * size
    return [10, 20, 30, 40, 50].slice(offset, offset + size)
  },
  expected: [30, 40],
} satisfies WordDefinition
