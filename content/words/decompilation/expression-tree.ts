import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 1,
  order: 39,
  en: {
    name: "Expression Tree",
    meaning: "Operators form internal nodes and operands form leaves. A tree makes grouping explicit.",
    prompt: "Render the {target} formula as an expression tree. Keep subtraction operands in order and verify the tree evaluator matches the grouped formula.",
    task: "Render the expression tree [\"*\",[\"+\",2,3],4] as infix text with spaces around operators and parentheses around every operation",
  },
  zh: {
    name: "表达式树",
    meaning: "运算符构成内部节点，操作数位于叶节点，树的结构明确表达分组方式。",
    prompt: "{target} 公式页把括号算式画成表达式树。减法不能交换左右子树，用原算式核对树的求值结果。",
    task: "把表达式树 [\"*\",[\"+\",2,3],4] 转成中缀文本，运算符两侧加空格，每次运算都加括号",
  },
  ja: {
    name: "式木",
    meaning: "演算子が内部ノード、オペランドが葉となり、式のまとまりが明確になります。",
    prompt: "{target} の式を木にして減算の左右を守り値を照合してください。",
    task: "式木 [\"*\",[\"+\",2,3],4] を各演算に括弧を付け、演算子の両側を空白にした中置表記にして",
  },
  es: {
    name: "Árbol de expresiones",
    meaning: "Los operadores son nodos internos y los operandos son hojas. El árbol muestra la agrupación.",
    prompt: "En {target} dibuja el árbol, respeta el orden de resta y compara el resultado.",
    task: "Convierte [\"*\",[\"+\",2,3],4] a notación infija con espacios alrededor de cada operador y paréntesis para cada operación",
  },
  ko: {
    name: "표현식 트리",
    meaning: "연산자가 내부 노드, 피연산자가 잎이 되어 식의 묶음을 명확히 나타냅니다.",
    prompt: "{target} 수식 트리에서 뺄셈 순서를 지키고 결과를 원식과 비교해 주세요.",
    task: "[\"*\",[\"+\",2,3],4]를 연산자 양옆에 공백을 넣고 모든 연산을 괄호로 감싼 중위 표기식으로 바꿔 줘",
  },
  fr: {
    name: "Arbre d’expression",
    meaning: "Les opérateurs sont des nœuds internes et les opérandes des feuilles. La structure indique les regroupements.",
    prompt: "En {target} dessine l’arbre, préserve l’ordre de soustraction et compare le résultat.",
    task: "Rends [\"*\",[\"+\",2,3],4] en notation infixe avec des espaces autour des opérateurs et des parenthèses pour chaque opération",
  },
  tags: "AST infix syntax compiler TypeScript C#",
  related: ['infix-notation', 'reverse-polish-notation'],
  demo: () => {
    type Tree = number | [string, Tree, Tree]
    function render(node: Tree): string {
      if (typeof node === 'number') return String(node)
      const [operator, left, right] = node
      return `(${render(left)} ${operator} ${render(right)})`
    }
    return render(['*', ['+', 2, 3], 4])
  },
  expected: '((2 + 3) * 4)',
} satisfies WordDefinition
