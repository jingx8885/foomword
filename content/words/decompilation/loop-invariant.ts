import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 7,
  order: 34,
  en: {
    name: "Loop Invariant",
    meaning: "An expression is loop-invariant if its value stays the same across iterations.",
    prompt: "Move constant canvas-size calculations outside the {target} drawing loop. Keep index-dependent expressions inside and compare output coordinates.",
    task: "If only idx changes, pick expressions independent of it from [width*height,idx*width,scale+2]",
  },
  zh: {
    name: "循环不变量",
    meaning: "循环中每轮取值都相同的表达式。",
    prompt: "{target} 绘图循环里画布尺寸没变。把只依赖宽高的计算提到循环外，依赖下标的保留，核对输出坐标。",
    task: "若只有 idx 变化，从 [width*height,idx*width,scale+2] 中选出与它无关的表达式",
  },
  ja: {
    name: "ループ不変量",
    meaning: "ループを繰り返しても値が変わらない式です。",
    prompt: "{target} で固定サイズの計算だけループ外に移し座標を比較してください。",
    task: "idx だけが変化する場合、[width*height,idx*width,scale+2] から idx に依存しない式を選んで",
  },
  es: {
    name: "Invariante de bucle",
    meaning: "El valor de una expresión invariante se mantiene entre iteraciones.",
    prompt: "En {target} saca del bucle solo cálculos de tamaño fijo y compara coordenadas.",
    task: "Si solo cambia idx, selecciona las expresiones independientes de idx en [width*height,idx*width,scale+2]",
  },
  ko: {
    name: "루프 불변식",
    meaning: "반복마다 값이 일정하게 유지되는 식입니다.",
    prompt: "{target}에서 고정 크기 계산만 반복문 밖으로 옮기고 좌표를 비교해 주세요.",
    task: "idx만 바뀔 때 [width*height,idx*width,scale+2] 중 idx에 의존하지 않는 식을 골라 줘",
  },
  fr: {
    name: "Invariant de boucle",
    meaning: "Une expression invariante garde la même valeur à chaque itération.",
    prompt: "En {target} sors les calculs de taille constante de la boucle et compare les coordonnées.",
    task: "Si seul idx change, choisis les expressions indépendantes de idx dans [width*height,idx*width,scale+2]",
  },
  tags: "LICM compiler optimization LLVM C++",
  related: ['induction-variable', 'strength-reduction'],
  demo: () => ['width*height', 'idx*width', 'scale+2'].filter(expression => !expression.split(/[+*]/).includes('idx')),
  expected: ['width*height', 'scale+2'],
} satisfies WordDefinition
