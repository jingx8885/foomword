import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 3,
  order: 8,
  en: {
    name: "Intermediate Representation",
    meaning: "A common format lets analysis work across different instruction sets.",
    task: "Normalize both “PLUS 3 4” and “SUM 3 4” into [“add”, left, right] with numeric operands",
  },
  zh: {
    name: "中间表示",
    meaning: "把不同指令集转换成统一格式，便于复用分析逻辑。",
    task: "把“PLUS 3 4”和“SUM 3 4”统一为 [\"add\", 左值, 右值]，操作数转成数字",
  },
  ja: {
    name: "中間表現",
    meaning: "命令セットが異なっても共通の形式で解析できます。",
    task: "「PLUS 3 4」と「SUM 3 4」を数値のオペランドを持つ [\"add\",左,右] に統一して",
  },
  es: {
    name: "Representación intermedia",
    meaning: "Un formato común permite analizar diferentes juegos de instrucciones.",
    task: "Normaliza «PLUS 3 4» y «SUM 3 4» como [\"add\",izquierda,derecha] con operandos numéricos",
  },
  ko: {
    name: "중간 표현",
    meaning: "서로 다른 명령어 집합을 공통 형식으로 분석할 수 있습니다.",
    task: "“PLUS 3 4”와 “SUM 3 4”를 숫자 피연산자를 갖는 [\"add\",왼쪽,오른쪽]으로 통일해 줘",
  },
  fr: {
    name: "Représentation intermédiaire",
    meaning: "Un format commun permet d’analyser différents jeux d’instructions.",
    task: "Normalise « PLUS 3 4 » et « SUM 3 4 » en [\"add\",gauche,droite] avec des opérandes numériques",
  },
  tags: "IR LLVM Rust compiler lifting C++",
  related: ['decompilation', 'disassembly', 'pseudocode', 'three-address-code', 'peephole-optimization'],
  demo: () => ['PLUS 3 4', 'SUM 3 4'].map(line => {
    const [name, left, right] = line.split(' ')
    if (['PLUS', 'SUM'].includes(name)) return ['add', Number(left), Number(right)]
  }),
  expected: [['add', 3, 4], ['add', 3, 4]],
} satisfies WordDefinition
