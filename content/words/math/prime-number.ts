import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 8,
  order: 44,
  en: {
    name: "Prime Number",
    meaning: "An integer greater than one whose only positive divisors are one and itself.",
    prompt: "Our {target} number filter accepts 1 and perfect squares. Stop trial division at the square root inclusive and add boundary cases.",
    task: "Filter [1,2,9,17,25,29] for prime numbers by trying divisors up to the square root",
  },
  zh: {
    name: "素数",
    meaning: "大于 1 且正因数只有 1 和自身的整数。",
    prompt: "{target} 素数筛选把 1 和完全平方数也选进来了。试除到平方根时要包含端点，补上边界用例。",
    task: "用不超过平方根的试除法，筛选 [1,2,9,17,25,29] 中的素数",
  },
  ja: {
    name: "素数",
    meaning: "1 より大きく、正の約数が 1 と自分自身だけの整数です。",
    prompt: "{target} で 1 を除き平方根を含めて試し割りしてください。",
    task: "平方根までの試し割りで [1,2,9,17,25,29] から素数だけを残して",
  },
  es: {
    name: "Número primo",
    meaning: "Entero mayor que uno cuyos únicos divisores positivos son uno y él mismo.",
    prompt: "En {target} excluye 1 y prueba divisores hasta la raíz incluida para descartar cuadrados.",
    task: "Filtra los primos de [1,2,9,17,25,29] probando divisores hasta la raíz cuadrada",
  },
  ko: {
    name: "소수",
    meaning: "1보다 크고 양의 약수가 1과 자기 자신뿐인 정수입니다.",
    prompt: "{target}에서 1을 제외하고 제곱근까지 포함해 나눠 완전제곱수를 걸러 주세요.",
    task: "제곱근까지 나눠 보며 [1,2,9,17,25,29]에서 소수만 골라 줘",
  },
  fr: {
    name: "Nombre premier",
    meaning: "Entier supérieur à un dont les seuls diviseurs positifs sont un et lui-même.",
    prompt: "En {target} exclus 1 et teste les diviseurs jusqu’à la racine incluse pour les carrés.",
    task: "Extrais les nombres premiers de [1,2,9,17,25,29] en testant les diviseurs jusqu’à la racine carrée",
  },
  tags: "Python C++ Rust number theory primality factor",
  related: ['modular-arithmetic', 'greatest-common-divisor'],
  demo: () => [1, 2, 9, 17, 25, 29].filter(number => {
    if (number < 2) return false
    for (let divisor = 2; divisor * divisor <= number; divisor++) {
      if (number % divisor === 0) return false
    }
    return true
  }),
  expected: [2, 17, 29],
} satisfies WordDefinition
