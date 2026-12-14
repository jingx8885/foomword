import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 8,
  order: 25,
  en: {
    name: "Dead Code Elimination",
    meaning: "Remove computations that have no effect on the program’s observable behavior.",
    task: "From pure assignments [sum=4,temp=8,tax=1], keep only those used in “sum + tax”",
  },
  zh: {
    name: "死代码消除",
    meaning: "删除对程序可观察行为没有影响的计算。",
    task: "从无副作用的赋值 [sum=4,temp=8,tax=1] 中仅保留“sum + tax”用到的项",
  },
  ja: {
    name: "デッドコード除去",
    meaning: "外部から観測できる動作に影響しない計算を取り除きます。",
    task: "副作用のない代入 [sum=4,temp=8,tax=1] から「sum + tax」が使うものだけを残して",
  },
  es: {
    name: "Eliminación de código muerto",
    meaning: "Elimina los cálculos que no afectan al comportamiento observable del programa.",
    task: "De las asignaciones sin efectos secundarios [sum=4,temp=8,tax=1] conserva solo las usadas en «sum + tax»",
  },
  ko: {
    name: "죽은 코드 제거",
    meaning: "관찰 가능한 프로그램 동작에 영향을 주지 않는 계산을 제거합니다.",
    task: "부작용 없는 대입 [sum=4,temp=8,tax=1] 중 “sum + tax”에 쓰이는 것만 남겨 줘",
  },
  fr: {
    name: "Élimination du code mort",
    meaning: "Les calculs sans effet sur le comportement observable du programme sont supprimés.",
    task: "Parmi les affectations sans effet de bord [sum=4,temp=8,tax=1], garde celles utilisées dans « sum + tax »",
  },
  tags: "DCE compiler optimization LLVM C++ Rust",
  related: ['common-subexpression-elimination', 'unreachable-code'],
  demo: () => {
    const reads = 'sum + tax'.split(' + ')
    return ['sum=4', 'temp=8', 'tax=1'].filter(line => reads.includes(line.split('=')[0]))
  },
  expected: ['sum=4', 'tax=1'],
} satisfies WordDefinition
