import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Assignment",
    meaning: "Stores a value in a variable or field.",
    prompt: "The {target} counter keeps its previous value after reset. Trace every assignment and make Reset set it to zero even after several increments.",
    task: "Start at 2, add 3, then assign zero.",
  },
  zh: {
    name: "变量赋值",
    meaning: "把值写入变量或字段。",
    prompt: "{target} 计数器重置后还显示上次的数值。追一下每次变量赋值的位置，保证连续加几次再重置也能归零。",
    task: "初值 2，加 3 后重新赋值为 0。",
  },
  ja: {
    name: "代入",
    meaning: "変数やフィールドに値を設定します。",
    prompt: "{target} カウンターの代入箇所を追い、何度増やしてもリセットでゼロにしてください。",
    task: "2 に 3 を足し、0 を代入します。",
  },
  es: {
    name: "Asignación",
    meaning: "Guarda un valor en una variable o campo.",
    prompt: "Rastrea las asignaciones del contador en {target}. Reiniciar debe dejarlo en cero tras varios incrementos.",
    task: "Empieza en 2, suma 3 y asigna 0.",
  },
  ko: {
    name: "대입",
    meaning: "변수나 필드에 값을 저장해요.",
    prompt: "{target} 카운터의 대입 위치를 추적하고 여러 번 증가해도 초기화하면 0이 되게 해 주세요.",
    task: "2에 3을 더하고 0을 대입합니다.",
  },
  fr: {
    name: "Affectation",
    meaning: "Enregistre une valeur dans une variable ou un champ.",
    prompt: "Suis les affectations du compteur en {target}. Après plusieurs incréments, la remise à zéro doit toujours fonctionner.",
    task: "Pars de 2, ajoute 3 puis affecte 0.",
  },
  tags: "variable let const state initialization 赋值 变量",
  related: ['function', 'conditional', 'loop'],
  effect: [
    "The reset overwrites 5 with {value}.",
    "先加到 5，重置赋值后变成 {value}。",
    "5 を {value} に上書き。",
    "El reinicio cambia 5 por {value}.",
    "5를 {value}으로 덮어씁니다.",
    "La remise à zéro remplace 5 par {value}.",
  ],
  demo: () => {
    let count = 2
    count += 3
    count = 0
    return count
  },
  expected: 0,
} satisfies WordDefinition
