import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 1,
  order: 38,
  en: {
    name: "Data Flow Analysis",
    meaning: "Track facts about values as they move through assignments, branches and merges.",
    prompt: "At the merge point in the {target} counting exercise show every possible count from incoming paths, not just the last visited value.",
    task: "At a merge, count may be 2 or 5. Propagate both possibilities through total = count * 3 and return the possible totals in ascending order",
  },
  zh: {
    name: "数据流分析",
    meaning: "跟踪赋值、分支和汇合过程中各个值的已知信息。",
    prompt: "{target} 计数课堂两条分支汇合后，列出 count 所有可能值，不能只留最后遍历到的那个。",
    task: "在分支汇合处 count 可能是 2 或 5，沿 total = count * 3 传播取值，按升序返回 total 的所有可能值",
  },
  ja: {
    name: "データフロー解析",
    meaning: "代入、分岐、合流を通して値について分かっている情報を追跡します。",
    prompt: "{target} の合流点で各経路の count 候補をすべて残してください。",
    task: "合流点で count が 2 または 5 のとき、total = count * 3 に伝播させて total の候補を昇順で返して",
  },
  es: {
    name: "Análisis de flujo de datos",
    meaning: "Sigue la información sobre valores a través de asignaciones, ramas y uniones.",
    prompt: "En {target} reúne todos los valores posibles de count en el punto de unión.",
    task: "Al unir ramas count puede ser 2 o 5. Propaga ambas opciones por total = count * 3 y devuelve los totales en orden ascendente",
  },
  ko: {
    name: "데이터 흐름 분석",
    meaning: "대입과 분기, 합류를 거치며 값에 대해 알려진 정보를 추적합니다.",
    prompt: "{target} 합류점에서 모든 경로의 count 후보를 유지해 주세요.",
    task: "합류점에서 count가 2 또는 5일 때 total = count * 3으로 가능한 값을 전파해 total을 오름차순으로 반환해 줘",
  },
  fr: {
    name: "Analyse de flot de données",
    meaning: "On suit les informations sur les valeurs au fil des affectations, branches et jonctions.",
    prompt: "En {target} rassemble toutes les valeurs possibles de count à la jonction.",
    task: "À la jonction, count vaut 2 ou 5. Propage ces possibilités dans total = count * 3 et donne les totaux par ordre croissant",
  },
  tags: "dataflow analysis IR compiler LLVM Java",
  related: ['abstract-interpretation', 'liveness-analysis'],
  demo: () => {
    const counts = new Set([2, 5])
    return [...counts].map(count => count * 3).sort((left, right) => left - right)
  },
  expected: [6, 15],
} satisfies WordDefinition
