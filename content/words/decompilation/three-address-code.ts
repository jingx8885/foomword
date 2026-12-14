import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 4,
  order: 49,
  en: {
    name: "Three-Address Code",
    meaning: "Break calculations into simple instructions with one destination and up to two source operands.",
    task: "Split “total = qty * price + tax” into two instructions using temp for the product. Return the lines as strings",
  },
  zh: {
    name: "三地址码",
    meaning: "把计算拆成简单指令，每条有一个目标和至多两个源操作数。",
    task: "把“total = qty * price + tax”拆成两条指令，用 temp 保存乘积，返回字符串数组",
  },
  ja: {
    name: "三番地コード",
    meaning: "計算を一つの出力先と最大二つの入力を持つ簡単な命令に分けます。",
    task: "「total = qty * price + tax」を積を temp に入れる二つの命令に分けて文字列の配列で返して",
  },
  es: {
    name: "Código de tres direcciones",
    meaning: "Divide un cálculo en instrucciones con un destino y como máximo dos operandos de origen.",
    task: "Divide «total = qty * price + tax» en dos instrucciones con el producto en temp y devuelve las líneas como cadenas",
  },
  ko: {
    name: "3주소 코드",
    meaning: "계산을 한 개의 목적지와 최대 두 개의 입력을 갖는 단순한 명령어로 나눕니다.",
    task: "“total = qty * price + tax”를 곱을 temp에 저장하는 두 명령으로 나누고 문자열 배열로 반환해 줘",
  },
  fr: {
    name: "Code à trois adresses",
    meaning: "Le calcul est décomposé en instructions ayant une destination et au plus deux opérandes sources.",
    task: "Décompose « total = qty * price + tax » en deux instructions avec le produit dans temp. Renvoie les lignes sous forme de chaînes",
  },
  tags: "TAC IR lowering temporaries compiler C++",
  related: ['intermediate-representation', 'peephole-optimization'],
  demo: () => {
    const [target, expression] = 'total = qty * price + tax'.split(' = ')
    const [product, fee] = expression.split(' + ')
    return [`temp = ${product}`, `${target} = temp + ${fee}`]
  },
  expected: ['temp = qty * price', 'total = temp + tax'],
} satisfies WordDefinition
