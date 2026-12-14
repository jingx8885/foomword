import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 6,
  order: 30,
  en: {
    name: "Sigmoid",
    meaning: "The logistic sigmoid smoothly maps real scores into the interval between zero and one.",
    prompt: "The binary classifier endpoint sometimes returns negative probabilities. Check whether the {target} service is exposing raw logits, apply sigmoid exactly once and test extreme inputs and zero.",
    task: "Apply the logistic sigmoid to [−2,0,2] and round each result to three decimals",
  },
  zh: {
    name: "S 形函数",
    meaning: "逻辑 S 形函数把任意实数分数平滑映射到 0 和 1 之间。",
    prompt: "二分类接口偶尔会返回负概率。检查 {target} 服务是不是直接把 logit 发出去了，确保 sigmoid 只做一次，补上零值和正负极大值的测试。",
    task: "将逻辑 S 形函数应用到 [−2,0,2]，结果各保留三位小数",
  },
  ja: {
    name: "シグモイド関数",
    meaning: "ロジスティック関数は実数を 0 と 1 の間の値に滑らかに変換します。",
    prompt: "二値分類 API が負の確率を返します。{target} でロジットがそのまま出ていないか確認し、シグモイドを 1 回だけ適用してゼロと両極端の入力を試してください。",
    task: "[−2,0,2] にロジスティック関数を適用し、小数第 3 位まで丸めて",
  },
  es: {
    name: "Función sigmoide",
    meaning: "La sigmoide logística transforma suavemente números reales en valores entre cero y uno.",
    prompt: "El servicio binario devuelve probabilidades negativas. Revisa si {target} expone logits sin convertir, aplica la sigmoide una sola vez y prueba el cero y ambos extremos.",
    task: "Aplica la sigmoide logística a [−2,0,2] y redondea cada valor a tres decimales",
  },
  ko: {
    name: "시그모이드 함수",
    meaning: "로지스틱 시그모이드는 실수를 0과 1 사이의 값으로 매끄럽게 바꿉니다.",
    prompt: "이진 분류 API가 가끔 음수 확률을 반환해요. {target} 서비스에서 로짓을 그대로 내보내는지 확인하고 시그모이드를 한 번만 적용해 0과 양쪽 극단값을 테스트해 주세요.",
    task: "[−2,0,2]에 로지스틱 시그모이드를 적용해 소수점 셋째 자리까지 반올림해 줘",
  },
  fr: {
    name: "Fonction sigmoïde",
    meaning: "La sigmoïde logistique transforme progressivement les scores réels en valeurs entre zéro et un.",
    prompt: "Le service de classification binaire renvoie parfois des probabilités négatives. Vérifie en {target} si les logits sont exposés, applique la sigmoïde une seule fois et teste zéro et les extrêmes.",
    task: "Applique la sigmoïde logistique à [−2,0,2] et arrondis chaque résultat à trois décimales",
  },
  tags: "Python PyTorch TensorFlow ML logistic binary classification",
  related: ['softmax', 'relu', 'gradient-descent'],
  demo: () => [-2, 0, 2].map(score => Number((1 / (1 + Math.exp(-score))).toFixed(3))),
  expected: [0.119, 0.5, 0.881],
} satisfies WordDefinition
