import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 2,
  order: 9,
  en: {
    name: "Abstract Syntax Tree",
    meaning: "A tree represents the structure of code. Nested nodes capture which operation happens first.",
    prompt: "The {target} formula editor evaluates addition before multiplication. Build an AST that respects precedence and check both plain and parenthesized input.",
    task: "Parse “2+3*4” as nested [operator,left,right] arrays with numeric leaves and normal precedence",
  },
  zh: {
    name: "抽象语法树",
    meaning: "用树表示代码结构，嵌套关系体现运算顺序。",
    prompt: "{target} 公式编辑器先加后乘了。按优先级建语法树，分别测有括号和没括号的表达式。",
    task: "按正常优先级把“2+3*4”解析为嵌套的 [运算符,左值,右值] 数组，叶节点用数字",
  },
  ja: {
    name: "抽象構文木",
    meaning: "コードの構造を木で表し、入れ子で演算の優先順位を示します。",
    prompt: "{target} で優先順位に従う構文木を作り、括弧ありとなしを試してください。",
    task: "「2+3*4」を通常の優先順位で解析して、数値を葉とする [演算子,左,右] の入れ子で返して",
  },
  es: {
    name: "Árbol de sintaxis abstracta",
    meaning: "Un árbol representa la estructura del código y el orden de las operaciones.",
    prompt: "Genera en {target} un AST con precedencia y prueba expresiones con y sin paréntesis.",
    task: "Analiza «2+3*4» según la precedencia habitual usando listas anidadas [operador,izquierda,derecha] con hojas numéricas",
  },
  ko: {
    name: "추상 구문 트리",
    meaning: "트리로 코드 구조를 표현하며 중첩 관계로 연산 순서를 나타냅니다.",
    prompt: "{target}에서 우선순위에 맞는 AST를 만들고 괄호 유무를 검사해 주세요.",
    task: "“2+3*4”를 통상적인 우선순위에 따라 숫자를 잎으로 둔 [연산자,왼쪽,오른쪽] 중첩 배열로 파싱해 줘",
  },
  fr: {
    name: "Arbre syntaxique abstrait",
    meaning: "Un arbre décrit la structure du code et l’imbrication indique la priorité des opérations.",
    prompt: "En {target} construis un AST respectant les priorités et teste avec et sans parenthèses.",
    task: "Analyse « 2+3*4 » avec les priorités usuelles en tableaux imbriqués [opérateur,gauche,droite] à feuilles numériques",
  },
  tags: "AST parser compiler Python JavaScript TypeScript",
  related: ['lexical-analysis', 'recursive-descent'],
  demo: () => {
    function parse(expression: string): unknown {
      for (const operator of ['+', '*']) {
        const split = expression.lastIndexOf(operator)
        if (split > 0) return [operator, parse(expression.slice(0, split)), parse(expression.slice(split + 1))]
      }
      return Number(expression)
    }
    return parse('2+3*4')
  },
  expected: ['+', 2, ['*', 3, 4]],
} satisfies WordDefinition
