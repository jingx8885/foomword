import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 1,
  order: 2,
  en: {
    name: "Decompilation",
    meaning: "Reconstruct readable logic from lower-level code. Original names and formatting may be lost.",
    task: "Turn the toy stack program PUSH 3, PUSH 5, ADD, RET into one return statement",
  },
  zh: {
    name: "反编译",
    meaning: "把低层代码还原为易读逻辑，原始命名和排版可能已经丢失。",
    task: "把教学栈程序 PUSH 3、PUSH 5、ADD、RET 还原成一条 return 语句",
  },
  ja: {
    name: "逆コンパイル",
    meaning: "低水準のコードから読みやすいロジックを復元します。元の名前や書式は失われることがあります。",
    task: "教材用のスタック命令 PUSH 3, PUSH 5, ADD, RET を一つの return 文に戻して",
  },
  es: {
    name: "Descompilación",
    meaning: "Reconstruye la lógica legible del código de bajo nivel. Los nombres y el formato pueden perderse.",
    task: "Convierte el programa de pila PUSH 3, PUSH 5, ADD, RET en una sola sentencia return",
  },
  ko: {
    name: "디컴파일",
    meaning: "저수준 코드에서 읽기 쉬운 로직을 복원합니다. 원래의 이름과 서식은 사라질 수 있습니다.",
    task: "교육용 스택 명령 PUSH 3, PUSH 5, ADD, RET를 return 문 하나로 복원해 줘",
  },
  fr: {
    name: "Décompilation",
    meaning: "On reconstitue la logique du code de bas niveau. Les noms et la mise en forme peuvent être perdus.",
    task: "Traduis le programme à pile PUSH 3, PUSH 5, ADD, RET en une seule instruction return",
  },
  tags: "reverse engineering compiler C Java Python VM",
  related: ['disassembly', 'pseudocode', 'intermediate-representation'],
  trial: {
    variable: "PUSH",
    initial: 3,
    alternatives: {"7":"return 7 + 5;","8":"return 8 + 5;"},
  },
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
