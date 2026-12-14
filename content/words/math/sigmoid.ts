import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 6,
  order: 30,
  en: {
    name: "Sigmoid",
    meaning: "The logistic sigmoid smoothly maps real scores into the interval between zero and one.",
    task: "Apply the logistic sigmoid to [−2,0,2] and round each result to three decimals",
  },
  zh: {
    name: "S 形函数",
    meaning: "逻辑 S 形函数把任意实数分数平滑映射到 0 和 1 之间。",
    task: "将逻辑 S 形函数应用到 [−2,0,2]，结果各保留三位小数",
  },
  ja: {
    name: "シグモイド関数",
    meaning: "ロジスティック関数は実数を 0 と 1 の間の値に滑らかに変換します。",
    task: "[−2,0,2] にロジスティック関数を適用し、小数第 3 位まで丸めて",
  },
  es: {
    name: "Función sigmoide",
    meaning: "La sigmoide logística transforma suavemente números reales en valores entre cero y uno.",
    task: "Aplica la sigmoide logística a [−2,0,2] y redondea cada valor a tres decimales",
  },
  ko: {
    name: "시그모이드 함수",
    meaning: "로지스틱 시그모이드는 실수를 0과 1 사이의 값으로 매끄럽게 바꿉니다.",
    task: "[−2,0,2]에 로지스틱 시그모이드를 적용해 소수점 셋째 자리까지 반올림해 줘",
  },
  fr: {
    name: "Fonction sigmoïde",
    meaning: "La sigmoïde logistique transforme progressivement les scores réels en valeurs entre zéro et un.",
    task: "Applique la sigmoïde logistique à [−2,0,2] et arrondis chaque résultat à trois décimales",
  },
  tags: "Python PyTorch TensorFlow ML logistic binary classification",
  related: ['softmax', 'relu', 'gradient-descent'],
  demo: () => [-2, 0, 2].map(score => Number((1 / (1 + Math.exp(-score))).toFixed(3))),
  expected: [0.119, 0.5, 0.881],
} satisfies WordDefinition
