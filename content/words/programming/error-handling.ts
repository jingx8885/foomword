import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 3,
  order: 12,
  en: {
    name: "Error Handling",
    meaning: "Detect failures and give the caller a useful response or a safe fallback.",
    task: "Try to parse \"{bad}\" as JSON and return an empty object on a syntax error",
  },
  zh: {
    name: "错误处理",
    meaning: "捕获失败，并向调用方提供明确反馈或安全的备用结果。",
    task: "尝试把 \"{bad}\" 解析为 JSON，遇到语法错误时返回空对象",
  },
  ja: {
    name: "エラー処理",
    meaning: "失敗を検出し、呼び出し元に有用な情報や安全な代替値を返します。",
    task: "\"{bad}\" を JSON として解析し、構文エラーの場合は空のオブジェクトを返す",
  },
  es: {
    name: "Gestión de errores",
    meaning: "Detecta fallos y ofrece información útil o una alternativa segura.",
    task: "Intenta analizar \"{bad}\" como JSON y devuelve un objeto vacío si hay un error de sintaxis",
  },
  ko: {
    name: "오류 처리",
    meaning: "실패를 감지하고 호출한 쪽에 유용한 정보나 안전한 대체 값을 제공합니다.",
    task: "\"{bad}\"를 JSON으로 파싱하고 구문 오류가 나면 빈 객체를 반환해 줘",
  },
  fr: {
    name: "Gestion des erreurs",
    meaning: "Détecte les échecs et fournit une réponse utile ou une solution de repli sûre.",
    task: "Essaie de lire \"{bad}\" en JSON et renvoie un objet vide en cas d’erreur de syntaxe",
  },
  tags: "JavaScript Python Java C# Swift Dart PHP try catch exception fallback",
  related: ['idempotency', 'exponential-backoff', 'graceful-degradation'],
  demo: () => {
    try {
      return JSON.parse('{bad}')
    } catch (error) {
      if (error instanceof SyntaxError) return {}
      throw error
    }
  },
  expected: {},
} satisfies WordDefinition
