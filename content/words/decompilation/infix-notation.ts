import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 6,
  order: 45,
  en: {
    name: "Infix Notation",
    meaning: "Operators sit between their operands. Precedence and parentheses determine grouping.",
    prompt: "The {target} math preview drops required parentheses. Print the infix expression with enough grouping to preserve the original tree.",
    task: "Render [\"*\",[\"+\",2,5],3] in infix notation with spaces around operators and only the parentheses needed for precedence",
  },
  zh: {
    name: "中缀表示法",
    meaning: "把运算符放在操作数之间，由优先级和括号决定如何分组。",
    prompt: "{target} 数学预览漏了必要括号。把树转成中缀算式，重新解析后分组结构要和原来一致。",
    task: "把 [\"*\",[\"+\",2,5],3] 转为中缀表达式，运算符两边留空格，只保留优先级所需的括号",
  },
  ja: {
    name: "中置記法",
    meaning: "演算子をオペランドの間に置き、優先順位と括弧で式のまとまりを決めます。",
    prompt: "{target} の中置式に必要な括弧を残し再解析で木を保ってください。",
    task: "[\"*\",[\"+\",2,5],3] を中置記法で表し、演算子の両側に空白を置き優先順位に必要な括弧だけ残して",
  },
  es: {
    name: "Notación infija",
    meaning: "Los operadores van entre los operandos. La precedencia y los paréntesis definen la agrupación.",
    prompt: "En {target} imprime la fórmula infija con los paréntesis necesarios para conservar el árbol.",
    task: "Expresa [\"*\",[\"+\",2,5],3] en notación infija con espacios alrededor de los operadores y solo los paréntesis necesarios",
  },
  ko: {
    name: "중위 표기법",
    meaning: "연산자를 피연산자 사이에 놓고 우선순위와 괄호로 연산 순서를 정합니다.",
    prompt: "{target} 중위식에 필요한 괄호를 남겨 다시 읽어도 같은 트리가 되게 해 주세요.",
    task: "[\"*\",[\"+\",2,5],3]을 연산자 양옆에 공백을 둔 중위식으로 바꾸고 우선순위에 필요한 괄호만 남겨 줘",
  },
  fr: {
    name: "Notation infixe",
    meaning: "Les opérateurs se placent entre leurs opérandes. Priorités et parenthèses déterminent les groupes.",
    prompt: "En {target} conserve les parenthèses de la notation infixe pour retrouver le même arbre.",
    task: "Exprime [\"*\",[\"+\",2,5],3] en notation infixe avec des espaces autour des opérateurs et seulement les parenthèses nécessaires",
  },
  tags: "operator precedence parser AST decompiler C",
  related: ['expression-tree', 'reverse-polish-notation'],
  demo: () => {
    const [outer, [inner, left, right], last] = ['*', ['+', 2, 5], 3] as const
    const child = `${left} ${inner} ${right}`
    const needsGroup = outer === '*' && inner === '+'
    return `${needsGroup ? `(${child})` : child} ${outer} ${last}`
  },
  expected: '(2 + 5) * 3',
} satisfies WordDefinition
