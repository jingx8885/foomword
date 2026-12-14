import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 1,
  order: 31,
  en: {
    name: "Unit Test",
    meaning: "Check one small part of the code in isolation against a specific expected result.",
    task: "Test a free-shipping threshold of 50 with prices [49,50,51] against [false,true,true] and return whether all tests pass",
  },
  zh: {
    name: "单元测试",
    meaning: "单独运行一小段代码，验证它是否产生明确的预期结果。",
    task: "满 50 包邮，用价格 [49,50,51] 和预期 [false,true,true] 测试，返回是否全部通过",
  },
  ja: {
    name: "単体テスト",
    meaning: "小さなコード単位を単独で実行し、期待した結果になるか確認します。",
    task: "50 以上で送料無料になる処理を価格 [49,50,51] と期待値 [false,true,true] でテストし、すべて合格かを返す",
  },
  es: {
    name: "Prueba unitaria",
    meaning: "Comprueba de forma aislada que una pequeña parte del código produzca el resultado esperado.",
    task: "Prueba el envío gratis a partir de 50 con precios [49,50,51] y valores esperados [false,true,true]. Devuelve si pasan todas las pruebas",
  },
  ko: {
    name: "단위 테스트",
    meaning: "작은 코드 단위를 분리해 예상한 결과가 나오는지 확인합니다.",
    task: "50 이상 무료 배송 조건을 가격 [49,50,51]과 예상값 [false,true,true]로 테스트하고 모두 통과했는지 반환해 줘",
  },
  fr: {
    name: "Test unitaire",
    meaning: "Vérifie isolément qu’une petite partie du code produit le résultat attendu.",
    task: "Teste la livraison gratuite à partir de 50 avec les prix [49,50,51] et les résultats attendus [false,true,true]. Renvoie si tous les tests passent",
  },
  tags: "Jest Vitest pytest JUnit Go Python Java JavaScript Ruby RSpec PHP PHPUnit Dart testing TDD assertion",
  related: ['mock', 'dependency-injection', 'polymorphism', 'vacuously-true', 'validation'],
  demo: () => {
    const shipsFree = (price = 0) => price >= 50
    const expected = [false, true, true]
    return [49, 50, 51].every((price, index) => shipsFree(price) === expected[index])
  },
  expected: true,
} satisfies WordDefinition
