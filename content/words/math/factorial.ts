import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 4,
  order: 45,
  en: {
    name: "Factorial",
    meaning: "Multiply all positive integers up to a nonnegative integer n. The empty product 0! equals one.",
    task: "Calculate the factorials of [0,3,5] using a loop",
  },
  zh: {
    name: "阶乘",
    meaning: "把 1 到非负整数 n 的所有正整数相乘。规定空乘积 0! 为 1。",
    task: "使用循环依次计算 [0,3,5] 的阶乘",
  },
  ja: {
    name: "階乗",
    meaning: "非負整数 n までの正の整数を掛け合わせます。空積の 0! は 1 です。",
    task: "ループで [0,3,5] の階乗を順に求めて",
  },
  es: {
    name: "Factorial",
    meaning: "Multiplica los enteros positivos hasta n para un entero no negativo n. El producto vacío 0! vale uno.",
    task: "Calcula los factoriales de [0,3,5] con un bucle",
  },
  ko: {
    name: "팩토리얼",
    meaning: "음이 아닌 정수 n까지의 양의 정수를 모두 곱합니다. 빈 곱인 0!은 1입니다.",
    task: "반복문으로 [0,3,5]의 팩토리얼을 각각 구해 줘",
  },
  fr: {
    name: "Factorielle",
    meaning: "On multiplie les entiers positifs jusqu’à l’entier naturel n. Le produit vide 0! vaut un.",
    task: "Calcule les factorielles de [0,3,5] avec une boucle",
  },
  tags: "Python JavaScript C++ discrete mathematics combinatorics n!",
  related: ['recursion', 'dynamic-programming', 'memoization', 'permutation', 'combination'],
  demo: () => [0, 3, 5].map(limit => {
    let product = 1
    for (let value = 2; value <= limit; value++) product *= value
    return product
  }),
  expected: [1, 6, 120],
} satisfies WordDefinition
