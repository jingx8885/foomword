import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 1,
  order: 31,
  en: {
    name: "Unit Test",
    meaning: "Check one small part of the code in isolation against a specific expected result.",
    prompt: "Customers qualify for free shipping at 50 but checkout disagrees. Add {target} unit tests just below, at and above the threshold before fixing the comparison.",
    task: "Test a free-shipping threshold of 50 with prices [49,50,51] against [false,true,true] and return whether all tests pass",
  },
  zh: {
    name: "单元测试",
    meaning: "单独运行一小段代码，验证它是否产生明确的预期结果。",
    prompt: "满 50 包邮，{target} 结算页刚好 50 还收运费。先给 49、50、51 补单元测试，再修比较条件。",
    task: "满 50 包邮，用价格 [49,50,51] 和预期 [false,true,true] 测试，返回是否全部通过",
  },
  ja: {
    name: "単体テスト",
    meaning: "小さなコード単位を単独で実行し、期待した結果になるか確認します。",
    prompt: "{target} で送料無料の境界 49、50、51 を単体テストしてから条件を修正してください。",
    task: "50 以上で送料無料になる処理を価格 [49,50,51] と期待値 [false,true,true] でテストし、すべて合格かを返す",
  },
  es: {
    name: "Prueba unitaria",
    meaning: "Comprueba de forma aislada que una pequeña parte del código produzca el resultado esperado.",
    prompt: "Añade pruebas unitarias en {target} para 49, 50 y 51 antes de corregir el envío gratis desde 50.",
    task: "Prueba el envío gratis a partir de 50 con precios [49,50,51] y valores esperados [false,true,true]. Devuelve si pasan todas las pruebas",
  },
  ko: {
    name: "단위 테스트",
    meaning: "작은 코드 단위를 분리해 예상한 결과가 나오는지 확인합니다.",
    prompt: "{target} 무료 배송 조건을 고치기 전에 49, 50, 51 단위 테스트를 추가해 주세요.",
    task: "50 이상 무료 배송 조건을 가격 [49,50,51]과 예상값 [false,true,true]로 테스트하고 모두 통과했는지 반환해 줘",
  },
  fr: {
    name: "Test unitaire",
    meaning: "Vérifie isolément qu’une petite partie du code produit le résultat attendu.",
    prompt: "En {target} teste 49, 50 et 51 avant de corriger la livraison gratuite dès 50.",
    task: "Teste la livraison gratuite à partir de 50 avec les prix [49,50,51] et les résultats attendus [false,true,true]. Renvoie si tous les tests passent",
  },
  tags: "Jest Vitest pytest JUnit Go Python Java JavaScript Ruby RSpec PHP PHPUnit Dart testing TDD assertion",
  related: ['mock', 'dependency-injection', 'polymorphism', 'vacuously-true', 'validation'],
  effect: [
    "49 still pays shipping. Both 50 and 51 ship free.",
    "49 仍收运费，50 和 51 都包邮，临界值算在内。",
    "49 は有料、50 と 51 は送料無料。",
    "49 paga envío. 50 y 51 no.",
    "49는 유료, 50과 51은 무료입니다.",
    "Port payant à 49, gratuit à 50 et 51.",
  ],
  demo: () => {
    const shipsFree = (price = 0) => price >= 50
    const expected = [false, true, true]
    return [49, 50, 51].every((price, index) => shipsFree(price) === expected[index])
  },
  expected: true,
} satisfies WordDefinition
