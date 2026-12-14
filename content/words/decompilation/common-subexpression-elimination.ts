import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 7,
  order: 26,
  en: {
    name: "Common Subexpression Elimination",
    meaning: "Reuse a previous computation when the same expression has unchanged inputs and no side effects.",
    prompt: "The {target} formula preview calculates the same sum twice. Reuse the result while inputs are unchanged and verify the operation count.",
    task: "Assign zero-based cache slots to [a+b,c*d,a+b] with unchanged inputs. Return each expression’s slot",
  },
  zh: {
    name: "公共子表达式消除",
    meaning: "同一表达式输入未变且没有副作用时，可复用先前计算的结果。",
    prompt: "{target} 公式预览把同一个加法算了两遍。输入没变就复用中间结果，核对减少了几次计算。",
    task: "输入不变，为 [a+b,c*d,a+b] 分配从 0 开始的缓存槽，返回每项对应的槽号",
  },
  ja: {
    name: "共通部分式除去",
    meaning: "副作用がなく入力も同じなら、同じ式の計算結果を再利用できます。",
    prompt: "{target} で入力が同じ間は和を再利用し計算回数を確認してください。",
    task: "入力が変わらない [a+b,c*d,a+b] に 0 始まりのキャッシュ枠を割り当て、各式の枠番号を返して",
  },
  es: {
    name: "Eliminación de subexpresiones comunes",
    meaning: "Reutiliza un cálculo si la expresión no tiene efectos secundarios y las entradas no cambian.",
    prompt: "Reutiliza en {target} sumas con entradas idénticas y cuenta las operaciones.",
    task: "Asigna posiciones de caché desde 0 a [a+b,c*d,a+b] con entradas fijas y devuelve la posición de cada expresión",
  },
  ko: {
    name: "공통 부분식 제거",
    meaning: "식에 부작용이 없고 입력이 같으면 이전 계산 결과를 재사용합니다.",
    prompt: "{target}에서 입력이 같을 때 합을 재사용하고 연산 횟수를 확인해 주세요.",
    task: "입력이 고정된 [a+b,c*d,a+b]에 0부터 캐시 슬롯을 배정하고 각 식의 슬롯 번호를 반환해 줘",
  },
  fr: {
    name: "Élimination des sous-expressions communes",
    meaning: "On réutilise le résultat d’une expression sans effet de bord si ses entrées restent identiques.",
    prompt: "En {target} réutilise les sommes aux entrées inchangées et compte les opérations.",
    task: "Attribue des cases de cache dès 0 à [a+b,c*d,a+b] à entrées fixes et renvoie le numéro de chaque expression",
  },
  tags: "CSE optimization SSA IR LLVM C++",
  related: ['dead-code-elimination', 'unreachable-code'],
  demo: () => {
    const slots = new Map<string, number>()
    return ['a+b', 'c*d', 'a+b'].map(expression => {
      if (!slots.has(expression)) slots.set(expression, slots.size)
      return slots.get(expression)
    })
  },
  expected: [0, 1, 0],
} satisfies WordDefinition
