import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 4,
  order: 5,
  en: {
    name: "Closure",
    meaning: "A function keeps access to the variables where it was created, even after its parent returns.",
    prompt: "Two {target} widgets share a counter by mistake. Capture the count in a closure per widget and verify resetting one leaves the other unchanged.",
    task: "Create a private counter starting at 0 and return the results of incrementing it three times",
  },
  zh: {
    name: "闭包",
    meaning: "即使外层函数已经返回，内部函数仍能访问创建时所在作用域的变量。",
    prompt: "{target} 两个组件的计数器串了。用闭包让每个实例独立保存计数，重置一个不能影响另一个。",
    task: "创建从 0 开始的私有计数器，返回连续三次加一后的值",
  },
  ja: {
    name: "クロージャ",
    meaning: "外側の関数が終了しても、内側の関数は定義された場所の変数を参照できます。",
    prompt: "{target} の各部品に独立したクロージャを持たせ、片方のリセットが干渉しないようにしてください。",
    task: "0 から始まる非公開カウンターを作り、3 回連続で 1 を加えた各結果を返す",
  },
  es: {
    name: "Clausura",
    meaning: "Una función conserva el acceso a las variables de su entorno aunque termine la función exterior.",
    prompt: "En {target} usa un cierre por contador y comprueba que reiniciar uno no cambie el otro.",
    task: "Crea un contador privado que parta de 0 y devuelve los resultados de incrementarlo tres veces",
  },
  ko: {
    name: "클로저",
    meaning: "바깥 함수가 끝나도 내부 함수는 정의될 때의 변수에 접근할 수 있습니다.",
    prompt: "{target}에서 카운터마다 클로저를 만들어 하나를 초기화해도 다른 값이 유지되게 해 주세요.",
    task: "0에서 시작하는 비공개 카운터를 만들고 세 번 1씩 증가시킨 결과를 순서대로 반환해 줘",
  },
  fr: {
    name: "Fermeture lexicale",
    meaning: "Une fonction garde accès aux variables de son environnement après le retour de la fonction englobante.",
    prompt: "En {target} isole chaque compteur dans une fermeture et teste les réinitialisations séparées.",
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
