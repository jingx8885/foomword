import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 8,
  order: 12,
  en: {
    name: "Jump Table",
    meaning: "An index selects a destination from a table, often implementing a switch statement.",
    prompt: "Replace the {target} color exercise’s repeated branches with an indexed table. Use a fallback color when the selection is out of range.",
    task: "Look up indices [2,0,7] in the zero-based table [red,green,blue]. Use gray for a missing entry",
  },
  zh: {
    name: "跳转表",
    meaning: "通过索引查表确定跳转目的地，常用于实现 switch 语句。",
    prompt: "{target} 颜色练习的多段分支改成按编号查表，编号不在范围内时用默认颜色。",
    task: "在从 0 编号的 [red,green,blue] 表中查找索引 [2,0,7]，缺失项用 gray",
  },
  ja: {
    name: "ジャンプテーブル",
    meaning: "添字で分岐先を選ぶ表で、switch 文などに使われます。",
    prompt: "{target} の色選択を表にし範囲外は既定色を返してください。",
    task: "0 始まりの表 [red,green,blue] で [2,0,7] を引き、範囲外は gray にして",
  },
  es: {
    name: "Tabla de saltos",
    meaning: "Un índice elige el destino de un salto, a menudo para implementar un switch.",
    prompt: "Cambia en {target} las ramas de color por una tabla con color predeterminado.",
    task: "Busca [2,0,7] en [red,green,blue] con índices desde 0 y usa gray si falta una entrada",
  },
  ko: {
    name: "점프 테이블",
    meaning: "인덱스로 분기 대상을 찾는 표로 switch 문 구현에 자주 쓰입니다.",
    prompt: "{target} 색상 분기를 표로 바꾸고 범위 밖은 기본색으로 처리해 주세요.",
    task: "0부터 시작하는 [red,green,blue]에서 [2,0,7]을 조회하고 없는 항목에는 gray를 써 줘",
  },
  fr: {
    name: "Table de sauts",
    meaning: "Un indice sélectionne une destination, souvent pour implémenter un switch.",
    prompt: "En {target} remplace les branches de couleur par une table avec couleur par défaut.",
    task: "Lis les indices [2,0,7] de [red,green,blue] à partir de 0. Utilise gray si l’entrée manque",
  },
  tags: "switch case compiler Assembly C C++",
  related: ['branch-prediction', 'conditional-branch'],
  demo: () => {
    const table = ['red', 'green', 'blue']
    return [2, 0, 7].map(index => table[index] ?? 'gray')
  },
  expected: ['blue', 'red', 'gray'],
} satisfies WordDefinition
