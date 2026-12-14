import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Routing",
    meaning: "Matches a URL to a view or handler and extracts its parameters.",
    prompt: "Our {target} catalog drops the active filter when I go back from a detail page. Store filters in the route and verify refresh and back navigation.",
    task: "Match /posts/42 to the post page and extract its numeric ID.",
  },
  zh: {
    name: "路由",
    meaning: "根据地址选择页面或处理函数，并取出参数。",
    prompt: "从详情返回 {target} 商品列表，筛选条件就丢了。把筛选写进路由参数，验证刷新和后退都能恢复。",
    task: "把 /posts/42 匹配到文章页并取出数字 ID。",
  },
  ja: {
    name: "ルーティング",
    meaning: "URL から表示先や処理を選び、引数を取り出します。",
    prompt: "{target} の詳細から戻ると絞り込みが消えます。ルートに条件を保存して更新と戻る操作で確認してください。",
    task: "/posts/42 からページと数値 ID を求めます。",
  },
  es: {
    name: "Enrutamiento",
    meaning: "Asocia una URL con una vista y extrae sus parámetros.",
    prompt: "Al volver al catálogo en {target} se pierde el filtro. Guárdalo en la ruta y verifica volver y recargar.",
    task: "Identifica la página y el ID numérico en /posts/42.",
  },
  ko: {
    name: "라우팅",
    meaning: "URL을 화면이나 처리 함수에 연결하고 매개변수를 추출해요.",
    prompt: "{target} 상세 화면에서 뒤로 가면 필터가 사라져요. 경로에 조건을 저장하고 새로고침과 뒤로 가기를 확인해 주세요.",
    task: "/posts/42의 페이지와 숫자 ID를 구합니다.",
  },
  fr: {
    name: "Routage",
    meaning: "Associe une URL à une vue et extrait ses paramètres.",
    prompt: "Au retour dans le catalogue en {target}, les filtres disparaissent. Inscris-les dans la route et teste retour et rechargement.",
    task: "Identifie la page et l’identifiant dans /posts/42.",
  },
  tags: "route URL navigation router frontend 路由",
  related: ['component', 'api', 'state-management'],
  demo: () => {
    const match = '/posts/42'.match(/^\/posts\/(\d+)$/)
    return match ? { page: 'post', id: Number(match[1]) } : null
  },
  expected: { page: 'post', id: 42 },
} satisfies WordDefinition
