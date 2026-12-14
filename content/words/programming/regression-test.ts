import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Regression Test",
    meaning: "A check that catches previously working behavior breaking after a change.",
    prompt: "The {target} search fix broke clearing the box. Write a regression test that clears it while a request is pending and verifies late results stay hidden.",
    task: "Start a search, clear the input, then receive [Moon]. Compare the list before and after adding a stale-response check.",
  },
  zh: {
    name: "回归测试",
    meaning: "检查改动有没有破坏原本正常的行为。",
    prompt: "{target} 搜索修完后，清空输入框又会冒出旧结果。补一个回归测试，请求还没回来就清空，等响应到达后列表仍应为空。",
    task: "发起搜索后立刻清空，旧请求随后返回 [Moon]。对比加上过期检查前后的列表。",
  },
  ja: {
    name: "回帰テスト",
    meaning: "変更で既存の機能が壊れていないか調べます。",
    prompt: "{target} 検索の修正後に古い結果が再表示されます。応答待ちで入力を消し、結果が戻らないことを回帰テストにしてください。",
    task: "検索してすぐ入力を消し、遅れて [Moon] を受信。古い応答を除外する前後を比較。",
  },
  es: {
    name: "Prueba de regresión",
    meaning: "Detecta fallos en funciones que antes funcionaban.",
    prompt: "Al borrar la búsqueda en {target} vuelven resultados antiguos. Añade una prueba que vacíe el campo durante la petición y compruebe que sigue vacío al responder.",
    task: "Busca, borra y recibe [Moon] tarde. Compara las listas antes y después de descartar respuestas antiguas.",
  },
  ko: {
    name: "회귀 테스트",
    meaning: "변경 때문에 정상 동작하던 기능이 깨졌는지 확인해요.",
    prompt: "{target} 검색 요청 중 입력을 지우면 늦게 온 결과가 다시 나타나요. 목록이 빈 상태를 유지하는 회귀 테스트를 추가해 주세요.",
    task: "검색 직후 입력을 지우고 [Moon]이 도착할 때 오래된 응답을 거르는 로직 적용 전후를 비교하세요.",
  },
  fr: {
    name: "Test de non-régression",
    meaning: "Vérifie qu’un changement ne casse pas une fonction existante.",
    prompt: "Des résultats réapparaissent après effacement dans la recherche en {target}. Ajoute un test qui vide la saisie pendant la requête et vérifie l’absence de résultats tardifs.",
    task: "Lance une recherche, efface le champ puis reçois [Moon]. Compare avant et après filtrage des réponses périmées.",
  },
  tags: "QA bugfix test regression 回归测试",
  related: ['unit-test', 'deployment', 'rollback'],
  effect: [
    "Before the fix, Moon reappears. After the fix, the cleared list stays empty.",
    "修复前，旧响应让 Moon 重新出现；修复后，清空的列表保持为空。",
    "修正前は Moon が再表示され、修正後は空のままです。",
    "Antes reaparece Moon. Después la lista sigue vacía.",
    "수정 전에는 Moon이 다시 보이고 수정 후에는 빈 상태를 유지합니다.",
    "Avant, Moon réapparaît. Après, la liste reste vide.",
  ],
  demo: () => {
    let query = 'moon'
    const requested = query
    query = ''
    const response = ['Moon']
    return { before: response, after: requested === query ? response : [] }
  },
  expected: { before: ['Moon'], after: [] },
} satisfies WordDefinition
