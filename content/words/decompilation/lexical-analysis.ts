import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 6,
  order: 43,
  en: {
    name: "Lexical Analysis",
    meaning: "A lexer groups source characters into tokens such as identifiers, numbers and operators.",
    task: "Split “score = count + 12” into tokens. Keep numbers as strings and ignore spaces",
  },
  zh: {
    name: "词法分析",
    meaning: "词法分析器把源代码字符分组成标识符、数字、运算符等词法单元。",
    task: "把“score = count + 12”拆分成词法单元，保留数字的字符串形式，忽略空格",
  },
  ja: {
    name: "字句解析",
    meaning: "ソースの文字列を識別子、数値、演算子などのトークンに分けます。",
    task: "「score = count + 12」をトークンに分け、数値は文字列のまま空白を無視して",
  },
  es: {
    name: "Análisis léxico",
    meaning: "Un analizador léxico agrupa los caracteres en identificadores, números y operadores.",
    task: "Divide «score = count + 12» en tokens. Conserva los números como cadenas e ignora los espacios",
  },
  ko: {
    name: "어휘 분석",
    meaning: "소스 문자를 식별자, 숫자, 연산자 같은 토큰으로 묶습니다.",
    task: "“score = count + 12”를 토큰으로 분리하고 숫자는 문자열로 두며 공백은 무시해 줘",
  },
  fr: {
    name: "Analyse lexicale",
    meaning: "Un analyseur lexical regroupe les caractères en identifiants, nombres et opérateurs.",
    task: "Découpe « score = count + 12 » en unités lexicales. Garde les nombres sous forme de chaînes et ignore les espaces",
  },
  tags: "lexer tokenizer compiler parser JavaScript Python",
  related: ['recursive-descent', 'abstract-syntax-tree'],
  demo: () => 'score = count + 12'.match(/[a-z]+|\d+|[=+]/g),
  expected: ['score', '=', 'count', '+', '12'],
} satisfies WordDefinition
