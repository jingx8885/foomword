import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 6,
  order: 16,
  en: {
    name: "Modular Arithmetic",
    meaning: "Work with remainders to wrap values around a cycle such as a clock or a carousel.",
    task: "Wrap zero-based carousel indices [−1,5,12] into the range 0 through 4",
  },
  zh: {
    name: "模运算",
    meaning: "利用除法余数，让数值在时钟或轮播图等周期内循环。",
    task: "将轮播图下标 [−1,5,12] 循环映射到 0 至 4",
  },
  ja: {
    name: "合同算術",
    meaning: "余りを使って時計やカルーセルのように範囲内で値を循環させます。",
    task: "カルーセルの添字 [−1,5,12] を 0 から 4 の範囲に循環させて",
  },
  es: {
    name: "Aritmética modular",
    meaning: "Usa restos para que los valores se repitan en ciclos como un reloj o un carrusel.",
    task: "Ajusta los índices [−1,5,12] de un carrusel al intervalo circular del 0 al 4",
  },
  ko: {
    name: "모듈러 연산",
    meaning: "나머지를 활용해 시계나 캐러셀처럼 값을 일정 범위에서 순환시킵니다.",
    task: "캐러셀 인덱스 [−1,5,12]를 0부터 4까지의 범위에서 순환하도록 변환해 줘",
  },
  fr: {
    name: "Arithmétique modulaire",
    meaning: "Les restes permettent de parcourir un cycle comme un cadran ou un carrousel.",
    task: "Ramène les indices [−1,5,12] d’un carrousel dans la plage cyclique de 0 à 4",
  },
  tags: "JavaScript Python modulo remainder wrap number theory",
  related: ['greatest-common-divisor', 'prime-number'],
  demo: () => [-1, 5, 12].map(index => ((index % 5) + 5) % 5),
  expected: [4, 0, 2],
} satisfies WordDefinition
