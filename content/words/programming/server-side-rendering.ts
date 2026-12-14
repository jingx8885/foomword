import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 12,
  order: 49,
  en: {
    name: "Server-Side Rendering",
    meaning: "The server sends ready-to-display HTML so the browser can show content before client scripts run.",
    prompt: "The {target} product page sends empty initial HTML. Render the product heading on the server and confirm it remains visible with client scripts disabled.",
    task: "Simulate rendering the fixed product name \"Tea\" on the server and return its HTML as an h1 heading",
  },
  zh: {
    name: "服务端渲染",
    meaning: "服务器生成可直接显示的 HTML，让浏览器在客户端脚本运行前就能展示内容。",
    prompt: "{target} 商品页首屏 HTML 里没有商品名。服务端直接渲染标题，禁用客户端脚本也能看到。",
    task: "模拟在服务器上渲染固定商品名 \"Tea\"，返回用 h1 标题包裹的 HTML",
  },
  ja: {
    name: "サーバーサイドレンダリング",
    meaning: "サーバーが表示用 HTML を送るため、ブラウザーはスクリプトの実行前に内容を表示できます。",
    prompt: "{target} の商品名をサーバーで描画し、スクリプトなしでも見えるか確認してください。",
    task: "固定の商品名 \"Tea\" をサーバーで描画する処理を模擬し、h1 見出しの HTML を返す",
  },
  es: {
    name: "Renderizado del lado del servidor",
    meaning: "El servidor genera HTML que el navegador puede mostrar antes de ejecutar los scripts del cliente.",
    prompt: "Renderiza el título en el servidor con {target} y comprueba que se vea sin scripts.",
    task: "Simula el renderizado del nombre fijo \"Tea\" en el servidor y devuelve el HTML como encabezado h1",
  },
  ko: {
    name: "서버 사이드 렌더링",
    meaning: "서버가 HTML을 만들어 보내므로 브라우저가 클라이언트 스크립트를 실행하기 전에도 내용을 표시합니다.",
    prompt: "{target} 서버에서 상품 제목을 렌더링하고 스크립트 없이도 보이는지 확인해 주세요.",
    task: "서버에서 고정 상품명 \"Tea\"를 렌더링한다고 가정하고 h1 제목의 HTML을 반환해 줘",
  },
  fr: {
    name: "Rendu côté serveur",
    meaning: "Le serveur envoie du HTML que le navigateur peut afficher avant d’exécuter les scripts du client.",
    prompt: "Génère le titre produit côté serveur en {target} et vérifie son affichage sans scripts.",
    task: "Simule le rendu côté serveur du nom de produit fixe \"Tea\" et renvoie le HTML d’un titre h1",
  },
  tags: "SSR HTML React Vue Next.js Nuxt JavaScript frontend hydration",
  related: ['lazy-loading', 'perceived-latency', 'optimistic-ui'],
  demo: () => {
    const product = { name: 'Tea' }
    return `<h1>${product.name}</h1>`
  },
  expected: '<h1>Tea</h1>',
} satisfies WordDefinition
