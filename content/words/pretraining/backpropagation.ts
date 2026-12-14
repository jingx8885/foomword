import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Backpropagation",
    meaning: "Applies the chain rule backwards to compute parameter gradients.",
    prompt: "A layer stopped learning in {target}. Compare its backward gradient with a finite difference and locate where the computation graph breaks.",
    task: "loss = (3w − 5)² · w = 2 → dloss/dw",
  },
  zh: {
    name: "反向传播",
    meaning: "用链式法则从损失反向计算各参数的梯度。",
    prompt: "{target} 模型有一层一直学不动。把反传梯度和有限差分对照，找出计算图在哪一步断开了。",
    task: "loss = (3w − 5)² · w = 2 → dloss/dw",
  },
  ja: {
    name: "誤差逆伝播",
    meaning: "連鎖律で損失から勾配を逆算します。",
    prompt: "{target} の勾配を有限差分と比較し計算グラフの切断箇所を探してください。",
    task: "loss = (3w − 5)² · w = 2 → dloss/dw",
  },
  es: {
    name: "Retropropagación",
    meaning: "Calcula gradientes hacia atrás con la regla de la cadena.",
    prompt: "Compara el gradiente en {target} con diferencias finitas y localiza la desconexión del grafo.",
    task: "loss = (3w − 5)² · w = 2 → dloss/dw",
  },
  ko: {
    name: "역전파",
    meaning: "연쇄 법칙으로 손실부터 기울기를 계산해요.",
    prompt: "{target}의 역전파와 유한 차분을 비교해 그래프가 끊긴 지점을 찾아 주세요.",
    task: "loss = (3w − 5)² · w = 2 → dloss/dw",
  },
  fr: {
    name: "Rétropropagation",
    meaning: "Calcule les gradients à rebours par dérivation en chaîne.",
    prompt: "Compare les gradients en {target} aux différences finies pour repérer la rupture du graphe.",
    task: "loss = (3w − 5)² · w = 2 → dloss/dw",
  },
  tags: "llm python 预训练 大模型 chain rule autograd backward 梯度",
  related: ['next-token-prediction', 'cross-entropy', 'adamw'],
  demo: () => {
    const weight = 2
    const input = 3
    const error = weight * input - 5
    return 2 * error * input
  },
  expected: 6,
} satisfies WordDefinition
