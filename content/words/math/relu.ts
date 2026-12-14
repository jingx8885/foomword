import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 7,
  order: 48,
  en: {
    name: "ReLU",
    meaning: "A neural network activation that keeps positive inputs and maps negative inputs to zero.",
    task: "Apply ReLU to the neuron inputs [−3,0,1.5,4] and return all activations",
  },
  zh: {
    name: "修正线性单元",
    meaning: "一种神经网络激活函数，保留正数，把负数变为零。",
    task: "对神经元输入 [−3,0,1.5,4] 应用 ReLU，返回所有激活值",
  },
  ja: {
    name: "正規化線形関数",
    meaning: "正の値をそのまま通し、負の値を 0 に変えるニューラルネットの活性化関数です。",
    task: "ニューロンの入力 [−3,0,1.5,4] に ReLU を適用して全ての出力を返して",
  },
  es: {
    name: "Unidad lineal rectificada",
    meaning: "Es una activación neuronal que conserva valores positivos y transforma los negativos en cero.",
    task: "Aplica ReLU a las entradas [−3,0,1.5,4] y devuelve todas las activaciones",
  },
  ko: {
    name: "정류 선형 유닛",
    meaning: "양수는 그대로 두고 음수는 0으로 바꾸는 신경망 활성화 함수입니다.",
    task: "뉴런 입력 [−3,0,1.5,4]에 ReLU를 적용하고 모든 활성화 값을 반환해 줘",
  },
  fr: {
    name: "Unité linéaire rectifiée",
    meaning: "Cette fonction d’activation garde les valeurs positives et remplace les négatives par zéro.",
    task: "Applique ReLU aux entrées [−3,0,1.5,4] et renvoie toutes les activations",
  },
  tags: "Python PyTorch TensorFlow activation ML neural network rectifier",
  related: ['softmax', 'sigmoid', 'gradient-descent'],
  demo: () => [-3, 0, 1.5, 4].map(value => Math.max(0, value)),
  expected: [0, 0, 1.5, 4],
} satisfies WordDefinition
