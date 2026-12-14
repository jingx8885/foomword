import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 9,
  order: 41,
  en: {
    name: "Logarithm",
    meaning: "Find the exponent needed to raise a given base to a target number.",
    prompt: "Size the {target} status field for a given number of distinct values. Use ceiling log base two and test either side of powers of two.",
    task: "Use a base-2 logarithm to find the minimum number of bits needed to encode 1000 distinct states",
  },
  zh: {
    name: "对数",
    meaning: "求底数需要取多少次方才能得到目标值。",
    prompt: "{target} 状态编码需要预留多少位？按状态数量取以 2 为底的对数再向上取整，重点测 2 的幂前后。",
    task: "用以 2 为底的对数计算表示 1000 种不同状态最少需要多少位二进制数",
  },
  ja: {
    name: "対数",
    meaning: "指定した底を何乗すれば目標の数になるかを示します。",
    prompt: "{target} で状態数の二進対数を切り上げ、2 の累乗前後の必要ビットを確認してください。",
    task: "底 2 の対数で 1000 状態の表現に必要な最小ビット数を求めて",
  },
  es: {
    name: "Logaritmo",
    meaning: "Indica a qué exponente hay que elevar una base para llegar a un número.",
    prompt: "En {target} calcula bits con logaritmo base dos redondeado arriba y prueba potencias de dos.",
    task: "Usa un logaritmo en base 2 para hallar el mínimo de bits para codificar 1000 estados distintos",
  },
  ko: {
    name: "로그",
    meaning: "밑을 몇 제곱해야 원하는 수가 되는지 나타냅니다.",
    prompt: "{target}에서 밑 2 로그를 올림해 비트 수를 구하고 2의 거듭제곱 경계를 검사해 주세요.",
    task: "밑이 2인 로그로 서로 다른 1000개 상태를 표현할 최소 비트 수를 구해 줘",
  },
  fr: {
    name: "Logarithme",
    meaning: "Il donne l’exposant auquel élever une base pour obtenir un nombre.",
    prompt: "En {target} arrondis le logarithme en base deux au supérieur et teste autour des puissances de deux.",
    task: "Avec un logarithme en base 2, calcule le nombre minimal de bits pour coder 1000 états distincts",
  },
  tags: "JavaScript Python logarithmic scale log2 binary information theory",
  related: ['entropy', 'decibel', 'root-mean-square'],
  demo: () => Math.ceil(Math.log2(1000)),
  expected: 10,
} satisfies WordDefinition
