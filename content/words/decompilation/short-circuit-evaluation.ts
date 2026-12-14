import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 9,
  order: 37,
  en: {
    name: "Short-Circuit Evaluation",
    meaning: "A logical expression can skip its right side when the left side already determines the result.",
    prompt: "Our {target} preview runs an expensive check even when ready is false. Short-circuit the condition and count calls to the second check.",
    task: "Evaluate ready && check() for ready values [false,true,false,true]. Return the number of calls to check, which always returns true",
  },
  zh: {
    name: "短路求值",
    meaning: "逻辑表达式左侧已能决定结果时，右侧就无需执行。",
    prompt: "{target} 预览在 ready 为假时还会做耗时检查。改成短路求值，统计第二个检查实际被调用几次。",
    task: "当 ready 依次为 [false,true,false,true] 时执行 ready && check()，check 总返回 true，求其调用次数",
  },
  ja: {
    name: "短絡評価",
    meaning: "論理式の左辺で結果が決まると右辺の評価を省略できます。",
    prompt: "{target} で ready が偽なら後続判定を省き呼出数を確認してください。",
    task: "ready が [false,true,false,true] の順で ready && check() を評価し、常に true を返す check の呼び出し回数を求めて",
  },
  es: {
    name: "Evaluación de cortocircuito",
    meaning: "Si el lado izquierdo ya determina el resultado lógico, se puede omitir el derecho.",
    prompt: "En {target} evita la segunda comprobación si ready es falso y cuenta sus llamadas.",
    task: "Evalúa ready && check() con ready en [false,true,false,true] y cuenta las llamadas a check, que siempre devuelve true",
  },
  ko: {
    name: "단락 평가",
    meaning: "논리식 왼쪽에서 결과가 정해지면 오른쪽의 평가를 생략할 수 있습니다.",
    prompt: "{target}에서 ready가 거짓이면 두 번째 검사를 건너뛰고 호출 수를 세어 주세요.",
    task: "ready가 [false,true,false,true]일 때 ready && check()를 평가하고 항상 true를 반환하는 check의 호출 횟수를 구해 줘",
  },
  fr: {
    name: "Évaluation en court-circuit",
    meaning: "Si la partie gauche suffit à déterminer le résultat logique, la partie droite peut être ignorée.",
    prompt: "En {target} saute le second test si ready est faux et compte les appels.",
    task: "Évalue ready && check() pour ready dans [false,true,false,true] et compte les appels à check qui renvoie toujours true",
  },
  tags: "boolean control flow branch JavaScript Java C++",
  related: ['conditional-branch', 'control-dependence'],
  demo: () => {
    let calls = 0
    function check() {
      calls++
      return true
    }
    for (const ready of [false, true, false, true]) ready && check()
    return calls
  },
  expected: 2,
} satisfies WordDefinition
