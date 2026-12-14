import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 11,
  order: 48,
  en: {
    name: "Abstract Interpretation",
    meaning: "Reason about sets of program values using summaries such as ranges instead of enumerating every input.",
    task: "If count is in [2,8], propagate its interval through 3 * count + 1 and return [minimum,maximum]",
  },
  zh: {
    name: "抽象解释",
    meaning: "用区间等摘要表示一组程序取值，无需逐一枚举输入就能推导结果范围。",
    task: "已知 count 的取值区间为 [2,8]，推导 3 * count + 1 的区间，返回 [最小值,最大值]",
  },
  ja: {
    name: "抽象解釈",
    meaning: "すべての入力を列挙せず、区間などで値の集合をまとめて扱います。",
    task: "count が [2,8] の範囲なら 3 * count + 1 の区間を求めて [最小値,最大値] を返して",
  },
  es: {
    name: "Interpretación abstracta",
    meaning: "Razona sobre conjuntos de valores mediante resúmenes como intervalos sin enumerar cada entrada.",
    task: "Si count está en [2,8], propaga el intervalo por 3 * count + 1 y devuelve [mínimo,máximo]",
  },
  ko: {
    name: "추상 해석",
    meaning: "모든 입력을 나열하지 않고 구간 같은 요약 정보로 값의 집합을 분석합니다.",
    task: "count의 범위가 [2,8]일 때 3 * count + 1의 범위를 구해 [최솟값,최댓값]을 반환해 줘",
  },
  fr: {
    name: "Interprétation abstraite",
    meaning: "Des résumés comme les intervalles permettent d’étudier des ensembles de valeurs sans énumérer chaque entrée.",
    task: "Si count appartient à [2,8], propage cet intervalle dans 3 * count + 1 et renvoie [minimum,maximum]",
  },
  tags: "range analysis intervals compiler static analysis IR",
  related: ['data-flow-analysis', 'liveness-analysis'],
  demo: () => {
    const [lower, upper] = [2, 8]
    return [3 * lower + 1, 3 * upper + 1]
  },
  expected: [7, 25],
} satisfies WordDefinition
