import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 5,
  order: 13,
  en: {
    name: "Hash Map",
    meaning: "A hash of each key helps locate its value quickly, even in a large collection.",
    prompt: "Count orders by color in a single pass in {target}. Use a hash map and initialize unseen colors without preloading the catalog.",
    task: "Count each color in [\"red\",\"blue\",\"red\"] and return the counts by color",
  },
  zh: {
    name: "哈希表",
    meaning: "用键的哈希值定位对应数据，即使集合很大也能快速查询。",
    prompt: "用 {target} 一遍统计各颜色的订单量。哈希表遇到新颜色就建计数，不用提前拉完整色表。",
    task: "统计 [\"red\",\"blue\",\"red\"] 中每种颜色的出现次数，按颜色返回统计结果",
  },
  ja: {
    name: "ハッシュマップ",
    meaning: "キーのハッシュを使い、大きな集合からも値を素早く見つけます。",
    prompt: "{target} で色別注文数をハッシュ表に 1 回の走査で集計してください。",
    task: "[\"red\",\"blue\",\"red\"] に各色が何回現れるかを色別に返す",
  },
  es: {
    name: "Tabla hash",
    meaning: "El hash de cada clave permite localizar su valor rápidamente en colecciones grandes.",
    prompt: "Cuenta pedidos por color en {target} con un mapa hash en una sola pasada.",
    task: "Cuenta las apariciones de cada color en [\"red\",\"blue\",\"red\"] y devuelve los totales por color",
  },
  ko: {
    name: "해시 맵",
    meaning: "키의 해시를 이용해 큰 데이터 집합에서도 값을 빠르게 찾습니다.",
    prompt: "{target} 해시 맵으로 한 번 순회하며 색상별 주문을 세어 주세요.",
    task: "[\"red\",\"blue\",\"red\"]에서 각 색상의 등장 횟수를 세어 색상별로 반환해 줘",
  },
  fr: {
    name: "Table de hachage",
    meaning: "Le hachage de chaque clé permet de retrouver rapidement sa valeur dans une grande collection.",
    prompt: "Compte les commandes par couleur en {target} en un passage avec une table de hachage.",
    task: "Compte les occurrences de chaque couleur dans [\"red\",\"blue\",\"red\"] et renvoie les totaux par couleur",
  },
  tags: "Python dict Java HashMap Go JavaScript Ruby Lua Map key value data structure",
  related: ['lru-cache', 'memoization'],
  demo: () => {
    const counts = new Map()
    for (const color of ['red', 'blue', 'red']) {
      counts.set(color, (counts.get(color) ?? 0) + 1)
    }
    return Object.fromEntries(counts)
  },
  expected: { red: 2, blue: 1 },
} satisfies WordDefinition
