import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 1,
  order: 8,
  en: {
    name: "Pure Function",
    meaning: "The same inputs always produce the same output without changing anything outside the function.",
    prompt: "Extract a pure {target} discount function. Calling it twice on the same cart must not compound the discount or modify the original prices.",
    task: "Write a pure function that applies a 25% discount to a price of 80 and call it twice",
  },
  zh: {
    name: "纯函数",
    meaning: "相同输入总是得到相同输出，而且不会改变函数外部的状态。",
    prompt: "把 {target} 折扣逻辑抽成纯函数。同一购物车算两次不能重复打折，也不能改原价。",
    task: "用纯函数给价格 80 打七五折，返回两次相同调用的结果",
  },
  ja: {
    name: "純粋関数",
    meaning: "同じ入力には必ず同じ結果を返し、外部の状態を変えません。",
    prompt: "{target} の割引を純粋関数にし、再実行で二重割引や元値の変更がないようにしてください。",
    task: "価格 80 を 25% 引きにする純粋関数を作り、2 回呼び出した結果を返す",
  },
  es: {
    name: "Función pura",
    meaning: "Las mismas entradas siempre dan el mismo resultado sin cambiar el estado externo.",
    prompt: "Extrae en {target} una función pura de descuento sin acumular rebajas ni tocar los precios.",
    task: "Crea una función pura que aplique un descuento del 25% a un precio de 80 y devuelve dos llamadas iguales",
  },
  ko: {
    name: "순수 함수",
    meaning: "외부 상태를 바꾸지 않고 같은 입력에 항상 같은 결과를 냅니다.",
    prompt: "{target} 할인 로직을 순수 함수로 분리해 중복 할인과 원가 수정을 막아 주세요.",
    task: "가격 80에 25% 할인을 적용하는 순수 함수를 만들고 두 번 호출한 결과를 반환해 줘",
  },
  fr: {
    name: "Fonction pure",
    meaning: "Les mêmes entrées donnent toujours le même résultat sans modifier l’état extérieur.",
    prompt: "Isole une fonction pure en {target} sans double remise ni modification des prix.",
    task: "Écris une fonction pure qui applique 25 % de remise au prix de 80 et renvoie les résultats de deux appels",
  },
  tags: "Haskell Scala JavaScript Python functional side effects",
  related: ['closure', 'higher-order-function', 'immutability'],
  effect: [
    "Both calls return {0}. The discount does not compound.",
    "两次都得到 {0}，不会在上一次折扣的基础上再打折。",
    "2 回とも {0} で二重割引になりません。",
    "Ambas llamadas dan {0} sin acumular descuentos.",
    "두 번 모두 {0}이며 중복 할인되지 않습니다.",
    "Les deux appels donnent {0}, sans cumul.",
  ],
  demo: () => {
    const discount = (price = 0, percent = 0) => price * (100 - percent) / 100
    return [discount(80, 25), discount(80, 25)]
  },
  expected: [60, 60],
} satisfies WordDefinition
