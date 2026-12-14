import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 4,
  order: 11,
  en: {
    name: "Regular Expression",
    meaning: "A compact pattern describes the text to find, extract or replace.",
    task: "Extract every run of digits from \"box12 shelf7\" as strings",
  },
  zh: {
    name: "正则表达式",
    meaning: "用简短的模式描述要查找、提取或替换的文本。",
    task: "从 \"box12 shelf7\" 中提取每段连续数字，保留字符串格式",
  },
  ja: {
    name: "正規表現",
    meaning: "検索、抽出、置換する文字列のパターンを短く表現します。",
    task: "\"box12 shelf7\" から連続する数字のまとまりをそれぞれ文字列として抽出する",
  },
  es: {
    name: "Expresión regular",
    meaning: "Un patrón breve describe el texto que quieres buscar, extraer o sustituir.",
    task: "Extrae cada grupo de dígitos consecutivos de \"box12 shelf7\" como cadena",
  },
  ko: {
    name: "정규 표현식",
    meaning: "찾거나 추출하거나 바꿀 문자열의 패턴을 간결하게 표현합니다.",
    task: "\"box12 shelf7\"에서 연속된 숫자 묶음을 각각 문자열로 추출해 줘",
  },
  fr: {
    name: "Expression régulière",
    meaning: "Un motif compact décrit le texte à trouver, extraire ou remplacer.",
    task: "Extrais chaque suite de chiffres de \"box12 shelf7\" sous forme de chaîne",
  },
  tags: "Regex RegExp JavaScript Python Go Java parsing string",
  related: ['api', 'middleware', 'serialization', 'validation'],
  demo: () => 'box12 shelf7'.match(/\d+/g),
  expected: ['12', '7'],
} satisfies WordDefinition
