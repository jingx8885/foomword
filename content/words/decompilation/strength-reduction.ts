import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 9,
  order: 42,
  en: {
    name: "Strength Reduction",
    meaning: "A compiler may replace a calculation with a cheaper equivalent, such as advancing a running offset by addition.",
    prompt: "The {target} grid exercise multiplies each index by a fixed stride. Replace repeated products with an increment and verify the first and last offsets.",
    task: "Reproduce offsets 12 + 4 * index for indices 0 through 4 using repeated addition instead of multiplication",
  },
  zh: {
    name: "强度削减",
    meaning: "编译器可以用代价较低的等价计算替换原运算，例如每次通过加法更新偏移量。",
    prompt: "{target} 网格练习每次都把下标乘固定步长。改成逐次累加，检查首尾偏移一致。",
    task: "对索引 0 至 4，用重复加法代替乘法，生成 12 + 4 * 索引 对应的偏移量数组",
  },
  ja: {
    name: "演算強度の低減",
    meaning: "コンパイラはオフセットを加算で更新するなど、より低コストの等価な演算に置き換えることがあります。",
    prompt: "{target} で固定幅の乗算を加算に替え先頭と末尾を確認してください。",
    task: "添字 0 から 4 まで 12 + 4 * 添字 のオフセットを乗算を使わず加算の繰り返しで求めて",
  },
  es: {
    name: "Reducción de fuerza",
    meaning: "El compilador puede sustituir una operación por otra equivalente más barata, como avanzar un desplazamiento mediante sumas.",
    prompt: "En {target} sustituye la multiplicación por incremento y verifica ambos extremos.",
    task: "Calcula los desplazamientos 12 + 4 * índice para índices de 0 a 4 con sumas sucesivas en lugar de multiplicar",
  },
  ko: {
    name: "강도 감소",
    meaning: "컴파일러는 오프셋을 덧셈으로 갱신하는 등 더 저렴한 동등 연산으로 바꿀 수 있습니다.",
    prompt: "{target}에서 고정 간격 곱셈을 덧셈으로 바꾸고 처음과 끝을 대조해 주세요.",
    task: "인덱스 0부터 4까지 12 + 4 * 인덱스의 오프셋을 곱셈 없이 덧셈을 반복해 구해 줘",
  },
  fr: {
    name: "Réduction de force",
    meaning: "Le compilateur peut choisir un calcul équivalent moins coûteux, par exemple avancer un décalage par addition.",
    prompt: "En {target} remplace le produit par un incrément et vérifie les deux extrémités.",
    task: "Calcule les décalages 12 + 4 * indice pour les indices de 0 à 4 par additions successives sans multiplication",
  },
  tags: "loop optimization compiler IR induction variable LLVM C++",
  related: ['induction-variable', 'loop-invariant'],
  demo: () => {
    const offsets = []
    let offset = 12
    for (let index = 0; index <= 4; index++) {
      offsets.push(offset)
      offset += 4
    }
    return offsets
  },
  expected: [12, 16, 20, 24, 28],
} satisfies WordDefinition
