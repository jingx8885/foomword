import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 4,
  order: 42,
  en: {
    name: "Vacuously True",
    meaning: "A claim about every member of an empty set is true because no member can contradict it.",
    prompt: "The {target} batch validator accepts an empty order because every check passes on an empty list. Require at least one item and positive quantities, with tests for both failures.",
    task: "Check whether all values are positive for [] and [2,-1] using every, and return both results",
  },
  zh: {
    name: "空真",
    meaning: "对空集合的所有成员作全称判断时，由于没有反例，判断成立。",
    prompt: "{target} 批量校验用 every，空订单也被放行了。要求至少有一项且每项数量都为正，空列表和负数分别加测试。",
    task: "用 every 判断 [] 和 [2,-1] 的元素是否全为正数，返回两个结果",
  },
  ja: {
    name: "空虚な真",
    meaning: "空集合では反例がないため、すべての要素に関する全称命題は真になります。",
    prompt: "{target} で空配列の every が真になります。1 件以上かつ全数量が正か検証してください。",
    task: "every で [] と [2,-1] の全要素が正かどうか調べ、両方の結果を返す",
  },
  es: {
    name: "Verdad vacía",
    meaning: "Una afirmación universal sobre un conjunto vacío es verdadera porque no hay contraejemplos.",
    prompt: "En {target} every acepta una lista vacía. Exige al menos una línea y cantidades positivas y prueba ambos fallos.",
    task: "Usa every para comprobar si todos los valores son positivos en [] y [2,-1] y devuelve ambos resultados",
  },
  ko: {
    name: "공허한 참",
    meaning: "공집합에는 반례가 없으므로 모든 원소에 관한 전칭 명제가 참입니다.",
    prompt: "{target} every가 빈 주문도 통과시켜요. 한 항목 이상과 양수 수량을 따로 검사해 주세요.",
    task: "every로 []와 [2,-1]의 모든 값이 양수인지 검사하고 두 결과를 반환해 줘",
  },
  fr: {
    name: "Vérité par vacuité",
    meaning: "Un énoncé universel sur un ensemble vide est vrai car aucun élément ne peut le contredire.",
    prompt: "En {target} every accepte le vide. Exige au moins un article et des quantités positives et teste les deux échecs.",
    task: "Avec every, vérifie si toutes les valeurs de [] puis de [2,-1] sont positives et renvoie les deux résultats",
  },
  tags: "JavaScript every Python all logic predicate quantifier empty array validation",
  related: ['validation', 'unit-test'],
  demo: () => [[], [2, -1]].map(values => values.every(value => value > 0)),
  expected: [true, false],
} satisfies WordDefinition
