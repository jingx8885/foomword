import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 3,
  order: 8,
  en: {
    name: "Intermediate Representation",
    meaning: "A common format lets analysis work across different instruction sets.",
    prompt: "Our {target} math editor accepts both PLUS and SUM. Normalize them to the same addition node so the evaluator has one implementation.",
    task: "Normalize both “PLUS 3 4” and “SUM 3 4” into [“add”, left, right] with numeric operands",
  },
  zh: {
    name: "中间表示",
    meaning: "把不同指令集转换成统一格式，便于复用分析逻辑。",
    prompt: "{target} 数学编辑器同时接受 PLUS 和 SUM。解析后统一转成加法节点，求值器里只保留一个实现。",
    task: "把“PLUS 3 4”和“SUM 3 4”统一为 [\"add\", 左值, 右值]，操作数转成数字",
  },
  ja: {
    name: "中間表現",
    meaning: "命令セットが異なっても共通の形式で解析できます。",
    prompt: "{target} で PLUS と SUM を同じ加算ノードに正規化してください。",
    task: "「PLUS 3 4」と「SUM 3 4」を数値のオペランドを持つ [\"add\",左,右] に統一して",
  },
  es: {
    name: "Representación intermedia",
    meaning: "Un formato común permite analizar diferentes juegos de instrucciones.",
    prompt: "Normaliza PLUS y SUM al mismo nodo de suma en {target}.",
    task: "Normaliza «PLUS 3 4» y «SUM 3 4» como [\"add\",izquierda,derecha] con operandos numéricos",
  },
  ko: {
    name: "중간 표현",
    meaning: "서로 다른 명령어 집합을 공통 형식으로 분석할 수 있습니다.",
    prompt: "{target}에서 PLUS와 SUM을 같은 덧셈 노드로 정규화해 주세요.",
    task: "“PLUS 3 4”와 “SUM 3 4”를 숫자 피연산자를 갖는 [\"add\",왼쪽,오른쪽]으로 통일해 줘",
  },
  fr: {
    name: "Représentation intermédiaire",
    meaning: "Un format commun permet d’analyser différents jeux d’instructions.",
    prompt: "En {target} normalise PLUS et SUM en un même nœud d’addition.",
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
