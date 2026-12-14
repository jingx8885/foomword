import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "HTTP Request",
    meaning: "A client message specifying a method, destination and optional data.",
    prompt: "Our {target} search loses spaces and plus signs. Check how the GET request encodes q and add a round-trip test with C++ and a space.",
    task: "Build a GET for “C++ tips”, page 2. Decode q to verify the round trip.",
  },
  zh: {
    name: "HTTP 请求",
    meaning: "客户端发给服务端的消息，包含方法、地址和可选数据。",
    prompt: "{target} 搜索接口会吃掉空格和加号。检查 GET 请求里的 q 是怎么编码的，用带空格的 C++ 搜索词做往返测试。",
    task: "搜索「C++ tips」第 2 页，构造 GET 请求，解码 q 核对是否还原。",
  },
  ja: {
    name: "HTTP リクエスト",
    meaning: "メソッド、宛先、必要なデータを含む要求です。",
    prompt: "{target} の検索で空白やプラスが消えます。GET の q を点検し、空白と C++ を含む往復を試してください。",
    task: "「C++ tips」の 2 ページ目を GET し、q を復号して確認。",
  },
  es: {
    name: "Petición HTTP",
    meaning: "Mensaje con método, destino y datos opcionales.",
    prompt: "La búsqueda en {target} pierde espacios y signos más. Revisa la codificación de q en GET y prueba C++ con espacios.",
    task: "Crea un GET para «C++ tips», página 2. Decodifica q y compara.",
  },
  ko: {
    name: "HTTP 요청",
    meaning: "메서드, 주소, 선택적 데이터를 담은 클라이언트 메시지예요.",
    prompt: "{target} 검색에서 공백과 더하기 기호가 사라져요. GET의 q 인코딩을 확인하고 공백이 든 C++ 검색어로 검증해 주세요.",
    task: "“C++ tips” 2페이지 GET 요청을 만들고 q를 디코딩해 확인하세요.",
  },
  fr: {
    name: "Requête HTTP",
    meaning: "Message client avec méthode, destination et données facultatives.",
    prompt: "La recherche en {target} perd les espaces et les signes plus. Vérifie l’encodage de q dans GET et teste C++ avec un espace.",
    task: "Crée un GET pour « C++ tips », page 2. Décode q pour vérifier.",
  },
  tags: "GET POST request response headers REST fetch HTTP 请求",
  related: ['component', 'api', 'state-management'],
  effect: [
    "Each plus becomes %2B and the space becomes %20. Decoding restores “{decoded}”.",
    "加号编码为 %2B，空格编码为 %20。解码后完整还原「{decoded}」。",
    "+ は %2B、空白は %20。復号結果は「{decoded}」。",
    "+ se codifica como %2B y el espacio como %20. Se recupera «{decoded}».",
    "+는 %2B, 공백은 %20으로 변환되어 “{decoded}”로 복원됩니다.",
    "+ devient %2B, l’espace %20. On retrouve « {decoded} ».",
  ],
  demo: () => {
    const query = encodeURIComponent('C++ tips')
    return { request: `GET /search?q=${query}&page=2`, decoded: decodeURIComponent(query) }
  },
  expected: { request: 'GET /search?q=C%2B%2B%20tips&page=2', decoded: 'C++ tips' },
} satisfies WordDefinition
