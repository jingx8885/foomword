import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 3,
  order: 12,
  en: {
    name: "Error Handling",
    meaning: "Detect failures and give the caller a useful response or a safe fallback.",
    prompt: "Malformed JSON crashes the {target} preferences page. Fall back to defaults on parse errors, log the failure and let unrelated errors propagate.",
    task: "Try to parse \"{bad}\" as JSON and return an empty object on a syntax error",
  },
  zh: {
    name: "错误处理",
    meaning: "捕获失败，并向调用方提供明确反馈或安全的备用结果。",
    prompt: "{target} 设置页遇到坏 JSON 就白屏。解析错误回退到默认配置并留日志，别把其他异常也吞了。",
    task: "尝试把 \"{bad}\" 解析为 JSON，遇到语法错误时返回空对象",
  },
  ja: {
    name: "エラー処理",
    meaning: "失敗を検出し、呼び出し元に有用な情報や安全な代替値を返します。",
    prompt: "{target} の JSON 構文エラーだけを記録して既定値に戻し、他の例外は伝えてください。",
    task: "\"{bad}\" を JSON として解析し、構文エラーの場合は空のオブジェクトを返す",
  },
  es: {
    name: "Gestión de errores",
    meaning: "Detecta fallos y ofrece información útil o una alternativa segura.",
    prompt: "En {target} usa valores predeterminados al fallar JSON, registra el fallo y propaga otros errores.",
    task: "Intenta analizar \"{bad}\" como JSON y devuelve un objeto vacío si hay un error de sintaxis",
  },
  ko: {
    name: "오류 처리",
    meaning: "실패를 감지하고 호출한 쪽에 유용한 정보나 안전한 대체 값을 제공합니다.",
    prompt: "{target} JSON 파싱 오류만 기록하고 기본값을 쓰며 다른 예외는 전달해 주세요.",
    task: "\"{bad}\"를 JSON으로 파싱하고 구문 오류가 나면 빈 객체를 반환해 줘",
  },
  fr: {
    name: "Gestion des erreurs",
    meaning: "Détecte les échecs et fournit une réponse utile ou une solution de repli sûre.",
    prompt: "En {target} reviens aux valeurs par défaut si le JSON est invalide, journalise et propage les autres erreurs.",
    task: "Essaie de lire \"{bad}\" en JSON et renvoie un objet vide en cas d’erreur de syntaxe",
  },
  tags: "JavaScript Python Java C# Swift Dart PHP try catch exception fallback",
  related: ['idempotency', 'exponential-backoff', 'graceful-degradation'],
  effect: [
    "Invalid JSON falls back to empty settings. Other errors are rethrown.",
    "JSON 格式错误时回退到空配置，其他异常仍向上抛出。",
    "不正な JSON は空設定に戻し、他の例外は再送出。",
    "JSON inválido devuelve ajustes vacíos. Otros errores se propagan.",
    "JSON 오류는 빈 설정으로 대체하고 다른 오류는 다시 던집니다.",
    "Le JSON invalide donne des paramètres vides. Les autres erreurs sont relancées.",
  ],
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
