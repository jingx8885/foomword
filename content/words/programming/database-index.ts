import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 8,
  order: 24,
  en: {
    name: "Database Index",
    meaning: "An extra lookup structure lets a database locate rows without scanning the whole table.",
    prompt: "Our {target} product lookup scans every row for an exact ID. Review existing indexes, avoid duplicates and compare the lookup plan before and after indexing.",
    task: "Build a hash index for rows 5=tea, 8=rice and 9=milk and look up the product with ID 8",
  },
  zh: {
    name: "数据库索引",
    meaning: "借助额外的查找结构定位数据行，避免每次都遍历整张表。",
    prompt: "{target} 商品服务按编号精确查询还在扫全表。先查已有索引，别重复建，再对比加索引前后的执行计划。",
    task: "为 5=tea、8=rice、9=milk 三行建立哈希索引，查询编号 8 的商品",
  },
  ja: {
    name: "データベース索引",
    meaning: "検索用の構造を追加し、すべての行を調べずに目的の行を探せるようにします。",
    prompt: "{target} の ID 検索で既存索引を確認し、重複を避けて実行計画を比較してください。",
    task: "5=tea、8=rice、9=milk のハッシュ索引を作り、ID 8 の商品を調べる",
  },
  es: {
    name: "Índice de base de datos",
    meaning: "Una estructura adicional permite localizar filas sin recorrer toda la tabla.",
    prompt: "Revisa índices de ID en {target}, evita duplicados y compara los planes de búsqueda.",
    task: "Crea un índice hash para las filas 5=tea, 8=rice y 9=milk y busca el producto con ID 8",
  },
  ko: {
    name: "데이터베이스 인덱스",
    meaning: "별도 검색 구조를 두어 테이블 전체를 훑지 않고 원하는 행을 찾습니다.",
    prompt: "{target} 상품 ID 조회에서 기존 인덱스를 확인하고 중복 없이 실행 계획을 비교해 주세요.",
    task: "5=tea, 8=rice, 9=milk에 대한 해시 인덱스를 만들고 ID가 8인 상품을 찾아 줘",
  },
  fr: {
    name: "Index de base de données",
    meaning: "Une structure supplémentaire permet de retrouver une ligne sans parcourir toute la table.",
    prompt: "Contrôle les index existants en {target} et compare les plans de recherche par ID sans doublon.",
    task: "Construis un index de hachage pour 5=tea, 8=rice et 9=milk puis recherche le produit d’identifiant 8",
  },
  tags: "SQL PostgreSQL MySQL SQLite B-tree hash lookup performance",
  related: ['pagination', 'crud', 'sql-join', 'transaction', 'sorting', 'binary-search'],
  effect: [
    "The index maps ID 8 directly to {value}.",
    "通过索引，编号 8 直接查到 {value}。",
    "ID 8 の検索結果は {value}。",
    "El índice devuelve {value} para 8.",
    "ID 8의 인덱스 결과는 {value}입니다.",
    "L’index associe 8 à {value}.",
  ],
  demo: () => {
    const rows = [{ id: 5, name: 'tea' }, { id: 8, name: 'rice' }, { id: 9, name: 'milk' }]
    const index = new Map(rows.map(row => [row.id, row]))
    return index.get(8)?.name
  },
  expected: 'rice',
} satisfies WordDefinition
