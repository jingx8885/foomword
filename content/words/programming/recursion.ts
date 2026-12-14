import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 8,
  order: 2,
  en: {
    name: "Recursion",
    meaning: "A function calls itself on a smaller problem until it reaches a stopping condition.",
    prompt: "The {target} countdown runs past zero. Stop recursion at the base case and handle zero without printing a negative step.",
    task: "Recursively count down from 4 through 1 and return the numbers in order",
  },
  zh: {
    name: "递归",
    meaning: "函数调用自身处理规模更小的问题，直到满足停止条件。",
    prompt: "{target} 倒计时递归到 0 还在往下跑。补上终止条件，起始值就是 0 时也别出现负数。",
    task: "从 4 递归倒数到 1，按顺序返回这些数字",
  },
  ja: {
    name: "再帰",
    meaning: "終了条件に達するまで、関数が問題を小さくしながら自分自身を呼び出します。",
    prompt: "{target} の再帰カウントを 0 で止め、開始が 0 の場合も検証してください。",
    task: "4 から 1 まで再帰的にカウントダウンし、数を順番に返す",
  },
  es: {
    name: "Recursión",
    meaning: "Una función se llama a sí misma con un problema más pequeño hasta alcanzar el caso base.",
    prompt: "Detén la recursión en {target} al llegar a cero y prueba el inicio en cero.",
    task: "Cuenta del 4 al 1 mediante recursión y devuelve los números en orden",
  },
  ko: {
    name: "재귀",
    meaning: "종료 조건에 도달할 때까지 문제를 줄여 가며 함수가 자신을 호출합니다.",
    prompt: "{target} 재귀 카운트가 0에서 끝나도록 하고 시작이 0인 경우도 확인해 주세요.",
    task: "재귀 호출로 4부터 1까지 거꾸로 세고 숫자를 순서대로 반환해 줘",
  },
  fr: {
    name: "Récursivité",
    meaning: "Une fonction se rappelle avec un problème plus petit jusqu’à atteindre le cas de base.",
    prompt: "Arrête le décompte récursif en {target} à zéro et teste un départ à zéro.",
    task: "Décompte de 4 à 1 par récursivité et renvoie les nombres dans cet ordre",
  },
  tags: "Python Java C++ JavaScript Rust algorithm base case",
  related: ['dynamic-programming', 'memoization', 'factorial'],
  demo: () => {
    const steps = [4]
    function countDown(current = 4) {
      if (current <= 1) return
      steps.push(current - 1)
      countDown(current - 1)
    }
    countDown()
    return steps
  },
  expected: [4, 3, 2, 1],
} satisfies WordDefinition
