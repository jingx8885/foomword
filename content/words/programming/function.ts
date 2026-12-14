import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Function",
    meaning: "A named operation you can call with inputs to get a result.",
    prompt: "The cart and checkout disagree on subtotals. Extract one {target} function and test zero quantity and multiple items through both callers.",
    task: "Calculate subtotals at 12 per item for quantities 3 and 0.",
  },
  zh: {
    name: "函数",
    meaning: "把一段逻辑封装成可以传入参数、取得结果的操作。",
    prompt: "购物车和结算页算出的小计不一致。把这段逻辑抽成共用的 {target} 函数，两边都测一下数量为零和多件购买的情况。",
    task: "单价 12，分别计算 3 件和 0 件的小计。",
  },
  ja: {
    name: "関数",
    meaning: "入力を受け取り結果を返せる処理のまとまりです。",
    prompt: "カートと決済で小計が異なります。{target} の共通関数にまとめ、数量ゼロと複数を両方で試してください。",
    task: "単価 12 で 3 個と 0 個の小計を求めます。",
  },
  es: {
    name: "Función",
    meaning: "Operación reutilizable que acepta argumentos y puede devolver un resultado.",
    prompt: "Unifica el subtotal del carrito y el pago en una función de {target}. Prueba ambas llamadas con cero y varias unidades.",
    task: "Calcula subtotales de 3 y 0 unidades a 12.",
  },
  ko: {
    name: "함수",
    meaning: "입력을 받아 결과를 돌려줄 수 있는 재사용 가능한 처리 단위예요.",
    prompt: "장바구니와 결제 소계가 달라요. {target} 공통 함수로 분리하고 두 화면에서 수량 0과 여러 개를 테스트해 주세요.",
    task: "단가 12로 3개와 0개의 소계를 구합니다.",
  },
  fr: {
    name: "Fonction",
    meaning: "Opération réutilisable qui reçoit des paramètres et peut renvoyer un résultat.",
    prompt: "Le panier et le paiement divergent. Extrais une fonction de sous-total en {target} et teste les deux appels avec zéro et plusieurs unités.",
    task: "Calcule les sous-totaux de 3 et 0 unités à 12.",
  },
  tags: "programming parameters arguments return method 函数",
  related: ['conditional', 'loop', 'assignment'],
  effect: [
    "Three items cost {0}. Zero items cost {1}.",
    "买 3 件小计 {0}，数量为零时小计 {1}。",
    "3 個で {0}、0 個で {1}。",
    "Tres cuestan {0}, cero cuestan {1}.",
    "3개는 {0}, 0개는 {1}입니다.",
    "Trois articles : {0}. Aucun : {1}.",
  ],
  demo: () => {
    const subtotal = (price: number, count: number) => price * count
    return [subtotal(12,3), subtotal(12,0)]
  },
  expected: [36,0],
} satisfies WordDefinition
