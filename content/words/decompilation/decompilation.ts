import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 1,
  order: 2,
  en: {
    name: "Decompilation",
    meaning: "Reconstruct readable logic from lower-level code. Original names and formatting may be lost.",
    prompt: "Our {target} classroom calculator shows only stack instructions. For PUSH {input}, PUSH 5, ADD, RET, show a readable return expression and compare its value with the toy interpreter.",
    task: "Turn the toy stack program PUSH {input}, PUSH 5, ADD, RET into one return statement",
  },
  zh: {
    name: "反编译",
    meaning: "把低层代码还原为易读逻辑，原始命名和排版可能已经丢失。",
    prompt: "{target} 算术教学器目前只显示栈指令。把 PUSH {input}、PUSH 5、ADD、RET 显示成可读的 return 表达式，和教学解释器核对结果。",
    task: "把教学栈程序 PUSH {input}、PUSH 5、ADD、RET 还原成一条 return 语句",
  },
  ja: {
    name: "逆コンパイル",
    meaning: "低水準のコードから読みやすいロジックを復元します。元の名前や書式は失われることがあります。",
    prompt: "{target} の教材で PUSH {input}、PUSH 5、ADD、RET を return 式で表示し計算結果を照合してください。",
    task: "教材用のスタック命令 PUSH {input}, PUSH 5, ADD, RET を一つの return 文に戻して",
  },
  es: {
    name: "Descompilación",
    meaning: "Reconstruye la lógica legible del código de bajo nivel. Los nombres y el formato pueden perderse.",
    prompt: "En la calculadora didáctica en {target} traduce PUSH {input}, PUSH 5, ADD, RET a una expresión return y verifica su valor.",
    task: "Convierte el programa de pila PUSH {input}, PUSH 5, ADD, RET en una sola sentencia return",
  },
  ko: {
    name: "디컴파일",
    meaning: "저수준 코드에서 읽기 쉬운 로직을 복원합니다. 원래의 이름과 서식은 사라질 수 있습니다.",
    prompt: "{target} 산수 교재에서 PUSH {input}, PUSH 5, ADD, RET를 return 식으로 보여 주고 결과를 대조해 주세요.",
    task: "교육용 스택 명령 PUSH {input}, PUSH 5, ADD, RET를 return 문 하나로 복원해 줘",
  },
  fr: {
    name: "Décompilation",
    meaning: "On reconstitue la logique du code de bas niveau. Les noms et la mise en forme peuvent être perdus.",
    prompt: "Dans la calculatrice pédagogique en {target} affiche PUSH {input}, PUSH 5, ADD, RET en expression return et compare la valeur.",
    task: "Traduis le programme à pile PUSH {input}, PUSH 5, ADD, RET en une seule instruction return",
  },
  tags: "reverse engineering compiler C Java Python VM",
  related: ['disassembly', 'pseudocode', 'intermediate-representation'],
  trial: {
    variable: "PUSH",
    initial: 3,
    alternatives: {"7":"return 7 + 5;","8":"return 8 + 5;"},
  },
  effect: [
    "The two pushes become operands. ADD combines {input} and 5 in one return statement.",
    "两次压栈的数变成加法的两个操作数，ADD 和 RET 合并成一条返回语句。",
    "2 回の PUSH が被演算子になり、{input} と 5 の和を返します。",
    "Los dos PUSH aportan los operandos. Se devuelve la suma de {input} y 5.",
    "두 PUSH가 피연산자가 되어 {input}과 5의 합을 반환합니다.",
    "Les deux PUSH donnent les opérandes. On renvoie la somme de {input} et 5.",
  ],
  demo: (first = 3) => {
    const stack: string[] = []
    for (const line of [`PUSH ${first}`, 'PUSH 5', 'ADD', 'RET']) {
      const [opcode, value] = line.split(' ')
      if (opcode === 'PUSH') stack.push(value)
      if (opcode === 'ADD') {
        const right = stack.pop()
        stack.push(`${stack.pop()} + ${right}`)
      }
      if (opcode === 'RET') return `return ${stack.pop()};`
    }
  },
  expected: 'return 3 + 5;',
} satisfies WordDefinition
