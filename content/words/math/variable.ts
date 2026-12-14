import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Variable",
    meaning: "A symbol representing a value that can vary or be unknown.",
    prompt: "Make quantity a variable in the {target} quote calculator. Keep unit price fixed and recalculate totals for each order size.",
    task: "price = 12 · quantity = [1,3,5] · total = price × quantity",
  },
  zh: {
    name: "变量",
    meaning: "代表可变数值或未知量的符号。",
    prompt: "{target} 报价工具别把数量写死。单价固定，数量做成变量，切换不同采购量时自动重算总价。",
    task: "price = 12 · quantity = [1,3,5] · total = price × quantity",
  },
  ja: {
    name: "変数",
    meaning: "変化する値や未知量を表す記号です。",
    prompt: "{target} の見積もりで単価を固定し数量を変えて合計を再計算してください。",
    task: "price = 12 · quantity = [1,3,5] · total = price × quantity",
  },
  es: {
    name: "Variable",
    meaning: "Símbolo de un valor cambiante o desconocido.",
    prompt: "En {target} fija el precio unitario y recalcula el total según la cantidad del pedido.",
    task: "price = 12 · quantity = [1,3,5] · total = price × quantity",
  },
  ko: {
    name: "변수",
    meaning: "변하거나 미지인 값을 나타내는 기호예요.",
    prompt: "{target} 견적에서 단가를 고정하고 수량에 따라 합계를 갱신해 주세요.",
    task: "price = 12 · quantity = [1,3,5] · total = price × quantity",
  },
  fr: {
    name: "Variable",
    meaning: "Symbole représentant une valeur variable ou inconnue.",
    prompt: "En {target} fixe le prix unitaire et recalcule le devis selon la quantité.",
    task: "price = 12 · quantity = [1,3,5] · total = price × quantity",
  },
  tags: "python algebra 变量",
  related: ['equation', 'constraint', 'objective-function'],
  demo: () => {
    const price = 12
    return [1,3,5].map(quantity => price*quantity)
  },
  expected: [12,36,60],
} satisfies WordDefinition
