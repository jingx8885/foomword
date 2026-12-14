import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 13,
  order: 17,
  en: {
    name: "Cross-Reference",
    meaning: "A link connects a symbol to a location where the code uses it.",
    prompt: "When I select size in the {target} lesson editor, highlight its reads and writes separately. Ignore similarly named identifiers.",
    task: "Find the 1-based line numbers using token size in “read size”, “read resize”, “show size”",
  },
  zh: {
    name: "交叉引用",
    meaning: "把符号和代码中使用该符号的位置关联起来。",
    prompt: "{target} 教材编辑器里点 size 时，把读和写用两种颜色标出来，别把 resize 一块选中。",
    task: "在“read size”“read resize”“show size”三行中找出用到完整词 size 的行号，从 1 开始",
  },
  ja: {
    name: "相互参照",
    meaning: "シンボルとそれを使用するコードの位置を結び付けます。",
    prompt: "{target} で size の読書きを分けて強調し resize は除いてください。",
    task: "「read size」「read resize」「show size」で単語 size を使う行の番号を 1 始まりで返して",
  },
  es: {
    name: "Referencia cruzada",
    meaning: "Vincula un símbolo con un lugar del código donde se utiliza.",
    prompt: "En {target} resalta lecturas y escrituras de size sin incluir resize.",
    task: "En «read size», «read resize», «show size», devuelve los números de línea desde 1 que usan la palabra completa size",
  },
  ko: {
    name: "상호 참조",
    meaning: "심벌과 그 심벌이 사용된 코드 위치를 연결합니다.",
    prompt: "{target}에서 size 읽기와 쓰기를 구분하고 resize는 제외해 주세요.",
    task: "“read size”, “read resize”, “show size”에서 온전한 토큰 size가 쓰인 줄 번호를 1부터 세어 반환해 줘",
  },
  fr: {
    name: "Référence croisée",
    meaning: "Un lien relie un symbole à un endroit du code qui l’utilise.",
    prompt: "En {target} distingue lectures et écritures de size sans sélectionner resize.",
    task: "Dans « read size », « read resize », « show size », liste les numéros de ligne dès 1 contenant le mot entier size",
  },
  tags: "xref source code navigation IDE C Java",
  related: ['call-graph', 'symbol-table', 'symbol-resolution'],
  demo: () => ['read size', 'read resize', 'show size']
    .flatMap((line, index) => line.split(' ').includes('size') ? [index + 1] : []),
  expected: [1, 3],
} satisfies WordDefinition
