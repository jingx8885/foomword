import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 2,
  order: 3,
  en: {
    name: "Stack",
    meaning: "The last item pushed is the first one popped, as when nested functions return.",
    task: "Push main, render and draw onto a call stack and return the names in exit order",
  },
  zh: {
    name: "栈",
    meaning: "最后压入的元素最先弹出，嵌套函数返回时就遵循这个顺序。",
    task: "依次将 main、render、draw 压入调用栈，返回它们退出时的顺序",
  },
  ja: {
    name: "スタック",
    meaning: "関数呼び出しのように最後に入れたものから取り出します。",
    task: "呼び出しスタックに main, render, draw を順に積み、終了順に名前を返して",
  },
  es: {
    name: "Pila",
    meaning: "El último en entrar es el primero en salir, como al regresar de llamadas anidadas.",
    task: "Apila main, render y draw y devuelve sus nombres en orden de salida",
  },
  ko: {
    name: "스택",
    meaning: "중첩 함수가 반환될 때처럼 마지막에 넣은 항목이 먼저 나옵니다.",
    task: "호출 스택에 main, render, draw를 순서대로 쌓고 종료 순서대로 이름을 반환해 줘",
  },
  fr: {
    name: "Pile",
    meaning: "Le dernier élément empilé ressort en premier, comme lors de retours de fonctions imbriquées.",
    task: "Empile main, render et draw sur la pile d’appels et renvoie les noms dans l’ordre de sortie",
  },
  tags: "C C++ Rust Assembly LIFO call stack frame data structure",
  related: ['pointer', 'heap', 'memory-mapping'],
  demo: () => {
    const stack = ['main', 'render', 'draw']
    const exits = []
    while (stack.length) exits.push(stack.pop())
    return exits
  },
  expected: ['draw', 'render', 'main'],
} satisfies WordDefinition
