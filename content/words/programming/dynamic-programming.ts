import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 10,
  order: 17,
  en: {
    name: "Dynamic Programming",
    meaning: "Solve overlapping subproblems once and combine their answers to solve a larger problem.",
    prompt: "Our {target} stair-route counter gets exponentially slower. Reuse counts for the previous two steps and verify against brute force on small staircases.",
    task: "Count the ways to climb 5 stairs taking 1 or 2 steps at a time, building up from 0 stairs",
  },
  zh: {
    name: "动态规划",
    meaning: "把重复出现的子问题各解一次，再组合已有结果解决大问题。",
    prompt: "{target} 爬楼路线计数越算越慢。一次能走一阶或两阶，复用前两阶结果，小规模用枚举核对。",
    task: "每次走 1 或 2 级，从 0 级开始逐级计算爬上 5 级台阶有多少种走法",
  },
  ja: {
    name: "動的計画法",
    meaning: "共通する部分問題を一度ずつ解き、その結果を組み合わせて大きな問題を解きます。",
    prompt: "{target} で直前 2 段の通り数を再利用し、小さな階段で全列挙と比較してください。",
    task: "1 回に 1 段か 2 段上がる場合、0 段から順に計算して 5 段の階段の上り方が何通りあるか返す",
  },
  es: {
    name: "Programación dinámica",
    meaning: "Resuelve una sola vez los subproblemas compartidos y combina sus respuestas.",
    prompt: "En {target} reutiliza los recuentos de los dos escalones anteriores y verifica con enumeración.",
    task: "Cuenta las formas de subir 5 escalones avanzando 1 o 2 a la vez, calculando desde el escalón 0",
  },
  ko: {
    name: "동적 계획법",
    meaning: "겹치는 부분 문제를 한 번씩 풀고 그 결과를 조합해 큰 문제를 해결합니다.",
    prompt: "{target}에서 앞 두 계단의 경우의 수를 재사용하고 작은 입력은 전수 확인해 주세요.",
    task: "한 번에 1칸 또는 2칸씩 오를 때 0칸부터 계산해 계단 5칸을 오르는 방법의 수를 반환해 줘",
  },
  fr: {
    name: "Programmation dynamique",
    meaning: "Résous chaque sous-problème commun une seule fois et combine les résultats.",
    prompt: "En {target} réutilise les résultats des deux marches précédentes et vérifie par énumération.",
    task: "Compte les façons de gravir 5 marches par pas de 1 ou 2 en calculant à partir de la marche 0",
  },
  tags: "DP Python C++ Rust Java algorithm tabulation",
  related: ['recursion', 'memoization', 'factorial'],
  demo: () => {
    const ways = [1, 1]
    for (let step = 2; step <= 5; step++) {
      ways[step] = ways[step - 1] + ways[step - 2]
    }
    return ways[5]
  },
  expected: 8,
} satisfies WordDefinition
