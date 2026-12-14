import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 9,
  order: 6,
  en: {
    name: "Memoization",
    meaning: "Remember a function’s result for each input so repeated calls can skip the calculation.",
    prompt: "Memoize the expensive {target} score calculation by input. Preserve output order and count real executions when values repeat.",
    task: "Square [3,3,5,3] with a cache and return both the results and the number of actual calculations",
  },
  zh: {
    name: "记忆化",
    meaning: "按输入保存函数结果，再次遇到同一输入时直接复用。",
    prompt: "{target} 评分函数重复计算相同输入太慢了。按输入缓存结果，输出保持原顺序，记一下实际算了几次。",
    task: "用缓存计算 [3,3,5,3] 各项的平方，返回结果和实际计算次数",
  },
  ja: {
    name: "メモ化",
    meaning: "入力ごとに関数の結果を保存し、同じ入力なら計算を省きます。",
    prompt: "{target} でスコアを入力別にメモ化し、順序を保って実行回数を測ってください。",
    task: "キャッシュを使い [3,3,5,3] の各値を二乗し、結果と実際の計算回数を返す",
  },
  es: {
    name: "Memoización",
    meaning: "Guarda el resultado de cada entrada para evitar repetir el cálculo.",
    prompt: "Memoriza puntuaciones por entrada en {target}, conserva el orden y cuenta los cálculos reales.",
    task: "Calcula los cuadrados de [3,3,5,3] con una caché y devuelve los resultados y el número de cálculos reales",
  },
  ko: {
    name: "메모이제이션",
    meaning: "입력별 결과를 저장해 같은 입력이 들어오면 계산을 건너뜁니다.",
    prompt: "{target} 점수를 입력별로 캐시하고 순서와 실제 계산 횟수를 확인해 주세요.",
    task: "캐시로 [3,3,5,3]의 각 수를 제곱하고 결과와 실제 계산 횟수를 반환해 줘",
  },
  fr: {
    name: "Mémoïsation",
    meaning: "Mémorise le résultat par entrée pour éviter de refaire le même calcul.",
    prompt: "Mémorise les scores par entrée en {target}, conserve l’ordre et compte les calculs réels.",
    task: "Calcule les carrés de [3,3,5,3] avec un cache et renvoie les résultats et le nombre de calculs effectués",
  },
  tags: "React useMemo Python JavaScript cache performance",
  related: ['recursion', 'dynamic-programming', 'factorial', 'hash-map', 'lru-cache'],
  demo: () => {
    const cache = new Map()
    const squares = [3, 3, 5, 3].map(value => {
      if (!cache.has(value)) cache.set(value, value ** 2)
      return cache.get(value)
    })
    return { squares, calculations: cache.size }
  },
  expected: { squares: [9, 9, 25, 9], calculations: 2 },
} satisfies WordDefinition
