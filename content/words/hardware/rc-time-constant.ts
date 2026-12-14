import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 7,
  order: 33,
  en: {
    name: "RC Time Constant",
    meaning: "Resistance times capacitance gives the time for an ideal RC step response to cover about 63% of the change.",
    prompt: "The {target} RC chart mixes microfarads and farads. Normalize inputs and label one time constant in milliseconds.",
    task: "Find the RC time constant in ms for a 10 kΩ resistor and a 2 µF capacitor",
  },
  zh: {
    name: "RC 时间常数",
    meaning: "电阻与电容的乘积，表示理想 RC 阶跃响应完成约 63% 变化所需的时间。",
    prompt: "{target} RC 曲线把微法当成了法拉。统一电容电阻单位，用毫秒标出一个时间常数的位置。",
    task: "电阻为 10 kΩ，电容为 2 µF，求 RC 时间常数，单位 ms",
  },
  ja: {
    name: "RC 時定数",
    meaning: "抵抗と静電容量の積で、理想 RC 回路のステップ応答が変化の約 63% に達する時間です。",
    prompt: "{target} の RC 計算で単位を揃え時定数を ms で示してください。",
    task: "抵抗 10 kΩ、容量 2 µF の RC 時定数を ms で求めて",
  },
  es: {
    name: "Constante de tiempo RC",
    meaning: "El producto de resistencia y capacitancia mide el tiempo de alcanzar un 63% del cambio ante un escalón ideal.",
    prompt: "En {target} normaliza las unidades RC y marca la constante en milisegundos.",
    task: "Calcula la constante de tiempo en ms para 10 kΩ y 2 µF",
  },
  ko: {
    name: "RC 시정수",
    meaning: "저항과 정전 용량의 곱으로, 이상적인 RC 계단 응답이 변화량의 약 63%에 도달하는 시간입니다.",
    prompt: "{target} RC 단위를 통일하고 시정수를 ms로 표시해 주세요.",
    task: "저항 10 kΩ과 커패시터 2 µF의 RC 시정수를 ms로 구해 줘",
  },
  fr: {
    name: "Constante de temps RC",
    meaning: "Le produit résistance-capacité donne le temps pour parcourir environ 63 % d’un échelon dans un circuit RC idéal.",
    prompt: "En {target} harmonise les unités RC et indique la constante en millisecondes.",
    task: "Calcule la constante de temps en ms pour 10 kΩ et 2 µF",
  },
  tags: "capacitor resistor tau SPICE analog circuit",
  related: ['low-pass-filter', 'fir-filter'],
  demo: () => 10_000 * 2e-6 * 1000,
  expected: 20,
} satisfies WordDefinition
