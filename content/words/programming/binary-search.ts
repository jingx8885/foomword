import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 5,
  order: 14,
  en: {
    name: "Binary Search",
    meaning: "Compare the target with the middle of a sorted list to rule out half the remaining items.",
    prompt: "Replace the linear lookup in the sorted {target} price table with binary search. Test both ends and a missing ID.",
    task: "Find the zero-based index of 10 in [2,4,6,8,10] by halving the search range",
  },
  zh: {
    name: "二分查找",
    meaning: "把目标和有序列表的中间项比较，每次排除约一半的候选项。",
    prompt: "{target} 价格表已经按编号排好序了，把逐行查找换成二分查找。测首尾编号和查不到的情况。",
    task: "每次将搜索范围减半，找出 10 在 [2,4,6,8,10] 中从 0 开始的索引",
  },
  ja: {
    name: "二分探索",
    meaning: "整列済みのリストの中央と比較し、毎回候補を約半分に絞ります。",
    prompt: "{target} の整列済み価格表を二分探索に変え、両端と欠番を試してください。",
    task: "範囲を半分ずつ絞り、[2,4,6,8,10] にある 10 の添字を 0 起点で返す",
  },
  es: {
    name: "Búsqueda binaria",
    meaning: "Compara el objetivo con el centro de una lista ordenada para descartar la mitad de los candidatos.",
    prompt: "Usa búsqueda binaria en la tabla ordenada en {target} y prueba extremos y ausencias.",
    task: "Reduce el intervalo a la mitad en cada paso y busca el índice de 10 en [2,4,6,8,10] contando desde 0",
  },
  ko: {
    name: "이진 탐색",
    meaning: "정렬된 목록의 가운데 값과 비교해 매번 후보의 절반을 제외합니다.",
    prompt: "{target} 정렬 가격표에 이진 검색을 적용하고 양끝과 없는 ID를 확인해 주세요.",
    task: "탐색 범위를 절반씩 줄여 [2,4,6,8,10]에서 10의 인덱스를 0부터 세어 반환해 줘",
  },
  fr: {
    name: "Recherche dichotomique",
    meaning: "Compare la cible au milieu d’une liste triée afin d’écarter la moitié des candidats.",
    prompt: "Remplace en {target} la recherche linéaire par une recherche binaire et teste bornes et absences.",
    task: "Divise la plage par deux à chaque étape et renvoie l’indice de 10 dans [2,4,6,8,10] en partant de 0",
  },
  tags: "C++ Python Java JavaScript Go algorithm sorted array logarithmic",
  related: ['sorting', 'database-index'],
  demo: () => {
    const values = [2, 4, 6, 8, 10]
    let left = 0
    let right = values.length - 1
    while (left <= right) {
      const middle = Math.floor((left + right) / 2)
      if (values[middle] === 10) return middle
      if (values[middle] < 10) left = middle + 1
      else right = middle - 1
    }
    return -1
  },
  expected: 4,
} satisfies WordDefinition
