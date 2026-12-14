import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 2,
  order: 10,
  en: {
    name: "Higher-Order Function",
    meaning: "A function can accept another function as an argument or return one as a result.",
    task: "Pass a doubling function to map and transform [2,4,6]",
  },
  zh: {
    name: "高阶函数",
    meaning: "把函数作为参数接收，或把函数作为结果返回。",
    task: "向 map 传入一个将数字翻倍的函数，转换 [2,4,6]",
  },
  ja: {
    name: "高階関数",
    meaning: "別の関数を引数として受け取るか、結果として返す関数です。",
    task: "値を 2 倍にする関数を map に渡して [2,4,6] を変換する",
  },
  es: {
    name: "Función de orden superior",
    meaning: "Una función puede recibir otra función como argumento o devolverla como resultado.",
    task: "Pasa una función que duplique el valor a map y transforma [2,4,6]",
  },
  ko: {
    name: "고차 함수",
    meaning: "함수를 인자로 받거나 결과로 돌려주는 함수입니다.",
    task: "값을 두 배로 만드는 함수를 map에 전달해 [2,4,6]을 변환해 줘",
  },
  fr: {
    name: "Fonction d’ordre supérieur",
    meaning: "Une fonction peut recevoir une autre fonction en argument ou la renvoyer comme résultat.",
    task: "Passe à map une fonction qui double chaque valeur de [2,4,6]",
  },
  tags: "JavaScript Python Scala Kotlin map filter reduce callback",
  related: ['closure', 'pure-function', 'immutability'],
  demo: () => {
    const double = (value = 0) => value * 2
    return [2, 4, 6].map(double)
  },
  expected: [4, 8, 12],
} satisfies WordDefinition
