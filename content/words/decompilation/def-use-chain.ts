import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 2,
  order: 20,
  en: {
    name: "Def-Use Chain",
    meaning: "Follow one assignment to each read that can still see that value.",
    task: "For a single variable with events [set,read,read,set,read], list 1-based reads of the first value",
  },
  zh: {
    name: "定义使用链",
    meaning: "从一次赋值出发，追踪所有仍能读到这次赋值的地方。",
    task: "同一变量的事件为 [set,read,read,set,read]，列出读取首个值的事件编号，从 1 开始",
  },
  ja: {
    name: "定義使用連鎖",
    meaning: "ある代入と、その値を読み取る箇所を結び付けます。",
    task: "変数一つのイベント [set,read,read,set,read] から最初の値を読む位置を 1 始まりで返して",
  },
  es: {
    name: "Cadena definición-uso",
    meaning: "Une una asignación con cada lectura que puede ver ese valor.",
    task: "En [set,read,read,set,read] de una variable, lista desde 1 las posiciones que leen el primer valor",
  },
  ko: {
    name: "정의 사용 체인",
    meaning: "하나의 대입을 그 값을 읽을 수 있는 각 위치와 연결합니다.",
    task: "한 변수의 이벤트 [set,read,read,set,read]에서 첫 번째 값을 읽는 위치를 1부터 세어 반환해 줘",
  },
  fr: {
    name: "Chaîne définition-utilisation",
    meaning: "Elle relie une affectation à chaque lecture qui peut en voir la valeur.",
    task: "Pour une variable et les événements [set,read,read,set,read], liste les positions dès 1 qui lisent la première valeur",
  },
  tags: "DU data flow SSA LLVM Java",
  related: ['static-single-assignment', 'phi-node', 'liveness-analysis'],
  demo: () => {
    const events = ['set', 'read', 'read', 'set', 'read']
    const uses = []
    for (let index = 1; index < events.length; index++) {
      if (events[index] === 'set') break
      if (events[index] === 'read') uses.push(index + 1)
    }
    return uses
  },
  expected: [2, 3],
} satisfies WordDefinition
