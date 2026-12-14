import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "HTTP Request",
    meaning: "A client message specifying a method, destination and optional data.",
    prompt: "Our {target} search loses spaces and plus signs. Check how the GET request encodes q and add a round-trip test with C++ and a space.",
    task: "Build a GET request for “a b” on page 2.",
  },
  zh: {
    name: "HTTP 请求",
    meaning: "客户端发给服务端的消息，包含方法、地址和可选数据。",
    prompt: "{target} 搜索接口会吃掉空格和加号。检查 GET 请求里的 q 是怎么编码的，用带空格的 C++ 搜索词做往返测试。",
    task: "为关键词 a b 和第 2 页构造 GET 请求。",
  },
  ja: {
    name: "HTTP リクエスト",
    meaning: "メソッド、宛先、必要なデータを含む要求です。",
    prompt: "{target} の検索で空白やプラスが消えます。GET の q を点検し、空白と C++ を含む往復を試してください。",
    task: "a b の 2 ページ目の GET を作ります。",
  },
  es: {
    name: "Petición HTTP",
    meaning: "Mensaje con método, destino y datos opcionales.",
    prompt: "La búsqueda en {target} pierde espacios y signos más. Revisa la codificación de q en GET y prueba C++ con espacios.",
    task: "Construye un GET para a b y la página 2.",
  },
  ko: {
    name: "HTTP 요청",
    meaning: "메서드, 주소, 선택적 데이터를 담은 클라이언트 메시지예요.",
    prompt: "{target} 검색에서 공백과 더하기 기호가 사라져요. GET의 q 인코딩을 확인하고 공백이 든 C++ 검색어로 검증해 주세요.",
    task: "a b의 2페이지 GET 요청을 만듭니다.",
  },
  fr: {
    name: "Requête HTTP",
    meaning: "Message client avec méthode, destination et données facultatives.",
    prompt: "La recherche en {target} perd les espaces et les signes plus. Vérifie l’encodage de q dans GET et teste C++ avec un espace.",
    task: "Prépare un GET pour a b en page 2.",
  },
  tags: "GET POST request response headers REST fetch HTTP 请求",
  related: ['component', 'api', 'state-management'],
  demo: () => {
    const query = encodeURIComponent('a b')
    return `GET /search?q=${query}&page=2`
  },
  expected: 'GET /search?q=a%20b&page=2',
} satisfies WordDefinition
