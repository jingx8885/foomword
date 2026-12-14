import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 4,
  order: 7,
  en: {
    name: "Stack Machine",
    meaning: "Operations take their inputs from the top of a stack and push the result back.",
    task: "Evaluate the postfix expression “8 3 - 2 *” on a stack",
  },
  zh: {
    name: "栈式虚拟机",
    meaning: "运算从栈顶取出输入，再把结果压回栈顶。",
    task: "用栈计算后缀表达式“8 3 - 2 *”",
  },
  ja: {
    name: "スタックマシン",
    meaning: "スタックの先頭から入力を取り出し、演算結果を積み直します。",
    task: "スタックで後置式「8 3 - 2 *」を計算して",
  },
  es: {
    name: "Máquina de pila",
    meaning: "Cada operación toma datos de la cima de la pila y apila el resultado.",
    task: "Evalúa la expresión posfija «8 3 - 2 *» con una pila",
  },
  ko: {
    name: "스택 머신",
    meaning: "스택 맨 위에서 입력을 꺼내 연산한 뒤 결과를 다시 쌓습니다.",
    task: "스택으로 후위 표기식 “8 3 - 2 *”를 계산해 줘",
  },
  fr: {
    name: "Machine à pile",
    meaning: "Une opération dépile ses entrées puis empile son résultat.",
    task: "Évalue l’expression postfixée « 8 3 - 2 * » avec une pile",
  },
  tags: "JVM Java Python RPN WebAssembly WASM",
  related: ['opcode', 'operand', 'bytecode'],
  demo: () => {
    const stack: number[] = []
    for (const token of '8 3 - 2 *'.split(' ')) {
      if (token === '-' || token === '*') {
        const right = Number(stack.pop())
        const left = Number(stack.pop())
        stack.push(token === '-' ? left - right : left * right)
      } else stack.push(Number(token))
    }
    return stack.pop()
  },
  expected: 10,
} satisfies WordDefinition
