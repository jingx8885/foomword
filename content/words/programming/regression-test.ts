import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Regression Test",
    meaning: "A check that catches previously working behavior breaking after a change.",
    prompt: "The {target} search fix broke clearing the box. Write a regression test that clears it while a request is pending and verifies late results stay hidden.",
    task: "Return the indices of tests that used to pass and now fail.",
  },
  zh: {
    name: "回归测试",
    meaning: "检查改动有没有破坏原本正常的行为。",
    prompt: "{target} 搜索修完后，清空输入框又会冒出旧结果。补一个回归测试，请求还没回来就清空，等响应到达后列表仍应为空。",
    task: "从两轮结果中找出原来通过、本次失败的测试下标。",
  },
  ja: {
    name: "回帰テスト",
    meaning: "変更で既存の機能が壊れていないか調べます。",
    prompt: "{target} 検索の修正後に古い結果が再表示されます。応答待ちで入力を消し、結果が戻らないことを回帰テストにしてください。",
    task: "前は成功し今は失敗する番号を返します。",
  },
  es: {
    name: "Prueba de regresión",
    meaning: "Detecta fallos en funciones que antes funcionaban.",
    prompt: "Al borrar la búsqueda en {target} vuelven resultados antiguos. Añade una prueba que vacíe el campo durante la petición y compruebe que sigue vacío al responder.",
    task: "Busca índices de pruebas que dejaron de pasar.",
  },
  ko: {
    name: "회귀 테스트",
    meaning: "변경 때문에 정상 동작하던 기능이 깨졌는지 확인해요.",
    prompt: "{target} 검색 요청 중 입력을 지우면 늦게 온 결과가 다시 나타나요. 목록이 빈 상태를 유지하는 회귀 테스트를 추가해 주세요.",
    task: "이전에는 통과했으나 실패한 인덱스를 찾습니다.",
  },
  fr: {
    name: "Test de non-régression",
    meaning: "Vérifie qu’un changement ne casse pas une fonction existante.",
    prompt: "Des résultats réapparaissent après effacement dans la recherche en {target}. Ajoute un test qui vide la saisie pendant la requête et vérifie l’absence de résultats tardifs.",
    task: "Renvoie les indices des tests passés puis échoués.",
  },
  tags: "QA bugfix test regression 回归测试",
  related: ['unit-test', 'deployment', 'rollback'],
  demo: () => {
    const oldResults = [true,true,false]
    const newResults = [true,false,true]
    return oldResults.flatMap((passed,index) => passed && !newResults[index] ? [index] : [])
  },
  expected: [1],
} satisfies WordDefinition
