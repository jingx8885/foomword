import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 5,
  order: 46,
  en: {
    name: "Recursive Descent",
    meaning: "A top-down parser calls functions for grammar rules and recurses into nested expressions.",
    task: "Parse and evaluate “2+(3+4)” by recursive descent, supporting single digits, addition and nested parentheses",
  },
  zh: {
    name: "递归下降",
    meaning: "自顶向下的解析器用函数表示语法规则，遇到嵌套表达式时递归解析。",
    task: "用递归下降法解析并计算“2+(3+4)”，支持单个数字、加法和嵌套括号",
  },
  ja: {
    name: "再帰下降構文解析",
    meaning: "文法規則に対応する関数を呼び出し、入れ子の式を再帰的に解析します。",
    task: "1 桁の数、加算、括弧の入れ子に対応する再帰下降法で「2+(3+4)」を解析して値を求めて",
  },
  es: {
    name: "Descenso recursivo",
    meaning: "El analizador descendente llama a funciones para las reglas de la gramática y usa recursión para expresiones anidadas.",
    task: "Analiza y evalúa «2+(3+4)» por descenso recursivo con dígitos individuales, sumas y paréntesis anidados",
  },
  ko: {
    name: "재귀 하강 파싱",
    meaning: "문법 규칙에 따른 함수를 호출하고 중첩된 식을 재귀적으로 분석합니다.",
    task: "한 자리 숫자와 덧셈, 중첩 괄호를 지원하는 재귀 하강 방식으로 “2+(3+4)”를 분석하고 계산해 줘",
  },
  fr: {
    name: "Descente récursive",
    meaning: "Un analyseur descendant appelle des fonctions pour les règles de grammaire et traite récursivement les expressions imbriquées.",
    task: "Analyse et évalue « 2+(3+4) » par descente récursive avec des nombres à un chiffre, des additions et des parenthèses imbriquées",
  },
  tags: "grammar parser syntax recursive descent compiler JavaScript",
  related: ['lexical-analysis', 'abstract-syntax-tree'],
  demo: () => {
    const source = '2+(3+4)'
    let index = 0
    function term(): number {
      if (source[index] !== '(') return Number(source[index++])
      index++
      const value = expression()
      index++
      return value
    }
    function expression(): number {
      let sum = term()
      while (source[index] === '+') {
        index++
        sum += term()
      }
      return sum
    }
    return expression()
  },
  expected: 9,
} satisfies WordDefinition
