import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 5,
  order: 44,
  en: {
    name: "Reverse Polish Notation",
    meaning: "Putting operators after their operands lets a stack evaluate expressions without parentheses.",
    task: "Convert the tree [\"-\",9,[\"*\",2,3]] to space-separated postfix notation by visiting each operator last",
  },
  zh: {
    name: "逆波兰表示法",
    meaning: "把运算符放在操作数之后，栈就能在没有括号的情况下计算表达式。",
    task: "遍历表达式树 [\"-\",9,[\"*\",2,3]]，先访问操作数再访问运算符，返回空格分隔的后缀表达式",
  },
  ja: {
    name: "逆ポーランド記法",
    meaning: "演算子をオペランドの後に置くと、括弧を使わずにスタックで計算できます。",
    task: "木 [\"-\",9,[\"*\",2,3]] の演算子をそれぞれ最後に訪れて空白区切りの後置表記にして",
  },
  es: {
    name: "Notación polaca inversa",
    meaning: "Colocar cada operador tras sus operandos permite evaluar la expresión con una pila sin paréntesis.",
    task: "Convierte [\"-\",9,[\"*\",2,3]] a notación posfija separada por espacios visitando cada operador al final",
  },
  ko: {
    name: "역폴란드 표기법",
    meaning: "피연산자 뒤에 연산자를 놓으면 괄호 없이 스택으로 식을 계산할 수 있습니다.",
    task: "트리 [\"-\",9,[\"*\",2,3]]에서 각 연산자를 마지막에 방문해 공백으로 구분한 후위 표기식으로 바꿔 줘",
  },
  fr: {
    name: "Notation polonaise inverse",
    meaning: "Placer les opérateurs après les opérandes permet de calculer avec une pile sans parenthèses.",
    task: "Convertis [\"-\",9,[\"*\",2,3]] en notation postfixée avec des espaces en visitant chaque opérateur en dernier",
  },
  tags: "RPN postfix stack compiler AST parser",
  related: ['expression-tree', 'infix-notation'],
  demo: () => {
    type Tree = number | [string, Tree, Tree]
    function postfix(node: Tree): string {
      if (typeof node === 'number') return String(node)
      const [operator, left, right] = node
      return `${postfix(left)} ${postfix(right)} ${operator}`
    }
    return postfix(['-', 9, ['*', 2, 3]])
  },
  expected: '9 2 3 * -',
} satisfies WordDefinition
