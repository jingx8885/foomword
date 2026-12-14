import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 2,
  order: 31,
  en: {
    name: "Ohm’s Law",
    meaning: "For an ideal resistor, voltage equals current multiplied by resistance.",
    task: "Calculate the current in mA through an ideal 1000 Ω resistor with 3.3 V across it",
  },
  zh: {
    name: "欧姆定律",
    meaning: "理想电阻两端的电压等于流过的电流乘以阻值。",
    task: "理想 1000 Ω 电阻两端电压为 3.3 V，求电流，单位 mA",
  },
  ja: {
    name: "オームの法則",
    meaning: "理想抵抗の両端の電圧は電流と抵抗値の積です。",
    task: "理想的な 1000 Ω の抵抗に 3.3 V がかかるとき電流を mA で求めて",
  },
  es: {
    name: "Ley de Ohm",
    meaning: "En una resistencia ideal la tensión es la corriente multiplicada por la resistencia.",
    task: "Calcula la corriente en mA por una resistencia ideal de 1000 Ω con 3,3 V entre sus extremos",
  },
  ko: {
    name: "옴의 법칙",
    meaning: "이상적인 저항 양단의 전압은 전류와 저항값의 곱입니다.",
    task: "이상적인 1000 Ω 저항 양단에 3.3 V가 걸릴 때 전류를 mA로 구해 줘",
  },
  fr: {
    name: "Loi d’Ohm",
    meaning: "Sur une résistance idéale la tension est le produit du courant par la résistance.",
    task: "Calcule en mA le courant dans une résistance idéale de 1000 Ω sous 3,3 V",
  },
  tags: "Ohm Ohms resistance voltage current circuit electronics",
  related: ['voltage-divider', 'operational-amplifier', 'pcb', 'power-budget'],
  demo: () => 3.3 / 1000 * 1000,
  expected: 3.3,
} satisfies WordDefinition
