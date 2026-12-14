import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Routing",
    meaning: "Matches a URL to a view or handler and extracts its parameters.",
    prompt: "Our {target} catalog drops the active filter when I go back from a detail page. Store filters in the route and verify refresh and back navigation.",
    task: "Open /products?color=blue&page=2, visit item 42, then read the filter and page after Back and reload.",
  },
  zh: {
    name: "路由",
    meaning: "根据地址选择页面或处理函数，并取出参数。",
    prompt: "从详情返回 {target} 商品列表，筛选条件就丢了。把筛选写进路由参数，验证刷新和后退都能恢复。",
    task: "打开 /products?color=blue&page=2，进入商品 42。分别读取后退和刷新后的颜色与页码。",
  },
  ja: {
    name: "ルーティング",
    meaning: "URL から表示先や処理を選び、引数を取り出します。",
    prompt: "{target} の詳細から戻ると絞り込みが消えます。ルートに条件を保存して更新と戻る操作で確認してください。",
    task: "/products?color=blue&page=2 から商品 42 に移動。戻った後と再読み込み後の色とページを確認。",
  },
  es: {
    name: "Enrutamiento",
    meaning: "Asocia una URL con una vista y extrae sus parámetros.",
    prompt: "Al volver al catálogo en {target} se pierde el filtro. Guárdalo en la ruta y verifica volver y recargar.",
    task: "Abre /products?color=blue&page=2 y ve al artículo 42. Comprueba color y página al volver y recargar.",
  },
  ko: {
    name: "라우팅",
    meaning: "URL을 화면이나 처리 함수에 연결하고 매개변수를 추출해요.",
    prompt: "{target} 상세 화면에서 뒤로 가면 필터가 사라져요. 경로에 조건을 저장하고 새로고침과 뒤로 가기를 확인해 주세요.",
    task: "/products?color=blue&page=2에서 상품 42로 이동한 뒤 뒤로 가기와 새로고침 후 색과 페이지를 확인하세요.",
  },
  fr: {
    name: "Routage",
    meaning: "Associe une URL à une vue et extrait ses paramètres.",
    prompt: "Au retour dans le catalogue en {target}, les filtres disparaissent. Inscris-les dans la route et teste retour et rechargement.",
    task: "Ouvre /products?color=blue&page=2 puis l’article 42. Vérifie couleur et page au retour et après actualisation.",
  },
  tags: "route URL navigation router frontend 路由",
  related: ['component', 'api', 'state-management'],
  effect: [
    "Back and reload both restore blue products on page 2.",
    "后退和刷新都从网址恢复了蓝色筛选和第 2 页。",
    "戻る操作でも再読み込みでも青・2 ページ目を復元。",
    "Volver y recargar conservan azul y página 2.",
    "뒤로 가기와 새로고침 모두 파란색과 2페이지를 복원합니다.",
    "Retour et actualisation rétablissent le bleu et la page 2.",
  ],
  demo: () => {
    const history = ['/products?color=blue&page=2', '/products/42']
    history.pop()
    const read = (route: string) => Object.fromEntries(route.split('?')[1].split('&').map(pair => pair.split('=')))
    return { back: read(history[0]), reload: read(history[0]) }
  },
  expected: { back: { color: 'blue', page: '2' }, reload: { color: 'blue', page: '2' } },
} satisfies WordDefinition
