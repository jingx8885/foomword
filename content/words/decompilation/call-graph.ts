import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 10,
  order: 15,
  en: {
    name: "Call Graph",
    meaning: "Functions are linked by arrows from each caller to the functions it calls.",
    task: "List the direct callers of draw from main→draw, main→tick, tick→draw",
  },
  zh: {
    name: "调用图",
    meaning: "用箭头从调用函数指向被调用函数，展示函数间的调用关系。",
    task: "给定 main→draw、main→tick、tick→draw，列出直接调用 draw 的函数",
  },
  ja: {
    name: "コールグラフ",
    meaning: "関数の呼び出し元から呼び出し先へ矢印を引いたグラフです。",
    task: "main→draw, main→tick, tick→draw から draw の直接の呼び出し元を列挙して",
  },
  es: {
    name: "Grafo de llamadas",
    meaning: "Las flechas van de cada función a las funciones que invoca.",
    task: "Lista quién llama directamente a draw en main→draw, main→tick, tick→draw",
  },
  ko: {
    name: "호출 그래프",
    meaning: "각 함수에서 그 함수가 호출하는 함수로 화살표를 그린 그래프입니다.",
    task: "main→draw, main→tick, tick→draw에서 draw를 직접 호출하는 함수를 나열해 줘",
  },
  fr: {
    name: "Graphe des appels",
    meaning: "Chaque flèche va d’une fonction vers une fonction qu’elle appelle.",
    task: "Liste les fonctions qui appellent directement draw dans main→draw, main→tick, tick→draw",
  },
  tags: "function graph static analysis Java Python C++",
  related: ['cross-reference', 'symbol-table', 'symbol-resolution'],
  demo: () => ['main→draw', 'main→tick', 'tick→draw']
    .map(edge => edge.split('→')).filter(([, target]) => target === 'draw').map(([source]) => source),
  expected: ['main', 'tick'],
} satisfies WordDefinition
