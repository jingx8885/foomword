import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 8,
  order: 47,
  en: {
    name: "Symbol Resolution",
    meaning: "Connect a name to its declaration by checking the nearest enclosing scopes first.",
    task: "Look up [size,rate] with local size=4 and global size=9, rate=3. Return the values, preferring local bindings",
  },
  zh: {
    name: "符号解析",
    meaning: "从最近的作用域向外查找，把名称与对应的声明关联起来。",
    task: "局部作用域有 size=4，全局有 size=9 和 rate=3，优先查找局部作用域，返回 [size,rate] 的值",
  },
  ja: {
    name: "シンボル解決",
    meaning: "最も近いスコープから外側を探して名前を宣言に結び付けます。",
    task: "局所に size=4、大域に size=9 と rate=3 があるとき、局所を優先して [size,rate] の値を返して",
  },
  es: {
    name: "Resolución de símbolos",
    meaning: "Vincula un nombre con su declaración buscando primero en los ámbitos más cercanos.",
    task: "Busca [size,rate] con size=4 local y size=9, rate=3 globales. Devuelve los valores dando prioridad al ámbito local",
  },
  ko: {
    name: "심벌 해석",
    meaning: "가장 가까운 범위부터 바깥으로 탐색해 이름을 선언과 연결합니다.",
    task: "지역에 size=4, 전역에 size=9와 rate=3이 있을 때 지역을 우선해 [size,rate]의 값을 반환해 줘",
  },
  fr: {
    name: "Résolution des symboles",
    meaning: "On relie un nom à sa déclaration en cherchant dans les portées les plus proches en premier.",
    task: "Cherche [size,rate] avec size=4 en local et size=9, rate=3 en global. Renvoie les valeurs en privilégiant la portée locale",
  },
  tags: "scope binding name lookup compiler shadowing C++ JavaScript",
  related: ['call-graph', 'cross-reference', 'symbol-table'],
  demo: () => {
    const local = new Map([['size', 4]])
    const global = new Map([['size', 9], ['rate', 3]])
    return ['size', 'rate'].map(name => local.get(name) ?? global.get(name))
  },
  expected: [4, 3],
} satisfies WordDefinition
