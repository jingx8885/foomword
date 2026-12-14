import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 10,
  order: 30,
  en: {
    name: "Structure Recovery",
    meaning: "Use repeated field offsets and access widths to sketch the layout of a record.",
    prompt: "Rebuild the {target} worksheet’s packed eight-byte record diagram from field starts. Show widths and label them as inferred under the no-padding assumption.",
    task: "For a packed 8-byte record with fields starting at bytes [0,2,6], return each field width in bytes",
  },
  zh: {
    name: "结构体恢复",
    meaning: "依据反复出现的字段偏移量和访问宽度，推测记录的布局。",
    prompt: "{target} 练习页已知紧凑记录总长 8 字节。根据字段起点补出各段宽度，并注明这个推断假设没有填充。",
    task: "一条 8 字节的紧凑记录中各字段起始偏移为 [0,2,6]，求每个字段的字节宽度",
  },
  ja: {
    name: "構造体の復元",
    meaning: "フィールドのオフセットとアクセス幅からレコードの配置を推定します。",
    prompt: "{target} で 8 バイト教材の開始位置から幅を求め、隙間なしの仮定を示してください。",
    task: "隙間のない 8 バイトのレコードで開始位置が [0,2,6] の各フィールド幅をバイトで返して",
  },
  es: {
    name: "Recuperación de estructuras",
    meaning: "Estima la disposición de un registro a partir de las posiciones y los anchos de acceso.",
    prompt: "En {target} calcula anchos de un registro de ocho bytes sin relleno y declara esa hipótesis.",
    task: "En un registro compacto de 8 bytes con campos en [0,2,6], devuelve el ancho en bytes de cada campo",
  },
  ko: {
    name: "구조체 복원",
    meaning: "필드 오프셋과 접근 폭을 바탕으로 레코드 배치를 추정합니다.",
    prompt: "{target}에서 8바이트 레코드 시작 위치로 폭을 구하고 패딩 없음 가정을 밝혀 주세요.",
    task: "빈틈 없는 8바이트 레코드에서 필드 시작 위치가 [0,2,6]일 때 각각의 바이트 폭을 구해 줘",
  },
  fr: {
    name: "Reconstruction de structures",
    meaning: "Les décalages et largeurs d’accès permettent de retrouver la disposition des champs.",
    prompt: "En {target} déduis les tailles sur huit octets en précisant l’hypothèse sans remplissage.",
    task: "Pour un enregistrement compact de 8 octets dont les champs commencent à [0,2,6], donne leur largeur en octets",
  },
  tags: "struct layout offset C C++ Rust",
  related: ['type-recovery', 'function-signature', 'array-stride', 'enum-recovery'],
  demo: () => {
    const starts = [0, 2, 6]
    return starts.map((start, index) => (starts[index + 1] ?? 8) - start)
  },
  expected: [2, 4, 2],
} satisfies WordDefinition
