import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Array",
    meaning: "An ordered collection whose items can be accessed by index.",
    prompt: "Filtering the {target} draft list breaks selection. Preserve each item’s original array index through filtering and test two identical titles.",
    task: "Return the original draft indices in draft, published, draft.",
  },
  zh: {
    name: "数组",
    meaning: "按顺序存放一组元素，可以通过下标访问。",
    prompt: "{target} 草稿列表过滤后点选会错位。过滤数组时保留原始下标，用两个同名草稿验证能选中正确那条。",
    task: "从草稿、已发布、草稿中找出草稿原始下标。",
  },
  ja: {
    name: "配列",
    meaning: "添字で参照できる順序付きの要素列です。",
    prompt: "{target} の絞り込み後に選択がずれます。元の配列の添字を残し、同名の下書きで検証してください。",
    task: "下書き、公開、下書きの下書き位置を返します。",
  },
  es: {
    name: "Arreglo",
    meaning: "Colección ordenada accesible por índice.",
    prompt: "Al filtrar borradores en {target} se pierde la selección. Conserva índices originales y prueba títulos repetidos.",
    task: "Busca las posiciones de borrador entre borrador, publicado, borrador.",
  },
  ko: {
    name: "배열",
    meaning: "인덱스로 접근하는 순서 있는 모음이에요.",
    prompt: "{target} 초안 목록 필터링 후 선택이 어긋나요. 원래 배열 인덱스를 보존하고 같은 제목으로 테스트해 주세요.",
    task: "초안, 발행, 초안에서 초안 위치를 구합니다.",
  },
  fr: {
    name: "Tableau",
    meaning: "Collection ordonnée accessible par indice.",
    prompt: "Après filtrage en {target}, la sélection se décale. Garde les indices initiaux et teste deux titres identiques.",
    task: "Trouve les indices des brouillons dans brouillon, publié, brouillon.",
  },
  tags: "list index filter map collection 数组",
  related: ['function', 'conditional', 'loop'],
  effect: [
    "The drafts retain their original positions: {value}.",
    "两条草稿保留了在原列表里的下标 {value}。",
    "元の添字 {value} が残ります。",
    "Se conservan los índices {value}.",
    "원래 인덱스 {value}를 유지합니다.",
    "Les indices {value} sont conservés.",
  ],
  demo: () => {
    return ['draft','published','draft'].map((state,index) => ({ state,index })).filter(row => row.state === 'draft').map(row => row.index)
  },
  expected: [0,2],
} satisfies WordDefinition
