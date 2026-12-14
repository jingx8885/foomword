import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 7,
  order: 16,
  en: {
    name: "Symbol Table",
    meaning: "A lookup table connects program names to details such as a type or a location.",
    prompt: "Show variable names instead of numbered slots in the {target} formula debugger. Fall back to the slot number for missing names.",
    task: "With slot 0 named width and slot 1 named height, render slots [1,0] as “name * name”",
  },
  zh: {
    name: "符号表",
    meaning: "用查找表把程序中的名称与类型或位置等信息关联起来。",
    prompt: "{target} 公式调试页把槽位编号换成变量名。符号表里查不到名字时保留原编号。",
    task: "槽位 0 名为 width，槽位 1 名为 height，将 [1,0] 显示为“名称 * 名称”",
  },
  ja: {
    name: "シンボルテーブル",
    meaning: "名前と型や位置などの情報を対応付ける表です。",
    prompt: "{target} の式表示でスロットを名前に置き換え、不明なら番号を残してください。",
    task: "スロット 0 が width、1 が height のとき [1,0] を「名前 * 名前」の形で表示して",
  },
  es: {
    name: "Tabla de símbolos",
    meaning: "Asocia los nombres del programa con datos como el tipo o la ubicación.",
    prompt: "En {target} cambia posiciones por nombres conocidos y conserva números desconocidos.",
    task: "Si 0 corresponde a width y 1 a height, muestra [1,0] como «nombre * nombre»",
  },
  ko: {
    name: "심벌 테이블",
    meaning: "프로그램의 이름을 타입이나 위치 등의 정보와 연결하는 표입니다.",
    prompt: "{target} 수식 슬롯을 변수명으로 바꾸고 없는 이름은 번호를 유지해 주세요.",
    task: "슬롯 0은 width, 1은 height일 때 [1,0]을 “이름 * 이름” 형태로 표시해 줘",
  },
  fr: {
    name: "Table des symboles",
    meaning: "Cette table relie les noms du programme à leur type ou à leur emplacement.",
    prompt: "En {target} remplace les indices par les noms connus et garde les autres numéros.",
    task: "Si 0 désigne width et 1 height, affiche [1,0] sous la forme « nom * nom »",
  },
  tags: "symbols compiler C++ Java debug metadata",
  related: ['call-graph', 'cross-reference', 'symbol-resolution'],
  demo: () => {
    const symbols = ['width', 'height']
    return [1, 0].map(slot => symbols[slot]).join(' * ')
  },
  expected: 'height * width',
} satisfies WordDefinition
