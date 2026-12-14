import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 4,
  order: 5,
  en: {
    name: "Closure",
    meaning: "A function keeps access to the variables where it was created, even after its parent returns.",
    task: "Create a private counter starting at 0 and return the results of incrementing it three times",
  },
  zh: {
    name: "闭包",
    meaning: "即使外层函数已经返回，内部函数仍能访问创建时所在作用域的变量。",
    task: "创建从 0 开始的私有计数器，返回连续三次加一后的值",
  },
  ja: {
    name: "クロージャ",
    meaning: "外側の関数が終了しても、内側の関数は定義された場所の変数を参照できます。",
    task: "0 から始まる非公開カウンターを作り、3 回連続で 1 を加えた各結果を返す",
  },
  es: {
    name: "Clausura",
    meaning: "Una función conserva el acceso a las variables de su entorno aunque termine la función exterior.",
    task: "Crea un contador privado que parta de 0 y devuelve los resultados de incrementarlo tres veces",
  },
  ko: {
    name: "클로저",
    meaning: "바깥 함수가 끝나도 내부 함수는 정의될 때의 변수에 접근할 수 있습니다.",
    task: "0에서 시작하는 비공개 카운터를 만들고 세 번 1씩 증가시킨 결과를 순서대로 반환해 줘",
  },
  fr: {
    name: "Fermeture lexicale",
    meaning: "Une fonction garde accès aux variables de son environnement après le retour de la fonction englobante.",
    task: "Crée un compteur privé partant de 0 et renvoie les valeurs après trois incréments successifs",
  },
  tags: "JavaScript TypeScript Python Swift Kotlin Dart Lua Ruby lexical scope",
  related: ['higher-order-function', 'pure-function', 'immutability'],
  demo: () => {
    function makeCounter() {
      let count = 0
      return () => ++count
    }
    const next = makeCounter()
    return [next(), next(), next()]
  },
  expected: [1, 2, 3],
} satisfies WordDefinition
