import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 2,
  order: 1,
  en: {
    name: "Gradient Descent",
    meaning: "Step against the gradient to reduce loss. Too high a learning rate can make the steps bounce across the minimum.",
    prompt: "Our {target} calibration job keeps overshooting the target. Can you trace gradient descent at a learning rate of {input}, log the loss after each step and flag any oscillation?",
    task: "Minimize (x−3)² from x=11 with learning rate {input} and return x after each of three steps",
  },
  zh: {
    name: "梯度下降",
    meaning: "沿梯度的反方向更新参数，目标是减小损失。学习率太高时，参数可能在最小值两侧来回振荡。",
    prompt: "{target} 校准脚本调参数时总是越过目标值。把梯度下降的学习率设成 {input}，逐步记录参数和损失，帮我判断是在收敛还是来回振荡。",
    task: "从 x=11 开始，以学习率 {input} 最小化 (x−3)²，返回连续三步中每步更新后的 x",
  },
  ja: {
    name: "勾配降下法",
    meaning: "損失を減らすために勾配と逆向きに進みます。学習率が高すぎると最小点の両側を行き来することがあります。",
    prompt: "{target} の校正処理で目標値を通り過ぎます。勾配降下法の学習率を {input} にして、各更新後のパラメータと損失から振動の有無を調べてください。",
    task: "x=11 から学習率 {input} で (x−3)² を最小化し、3 回の更新後の x を順に返して",
  },
  es: {
    name: "Descenso del gradiente",
    meaning: "Avanza en sentido contrario al gradiente para reducir la pérdida. Una tasa de aprendizaje excesiva puede provocar oscilaciones alrededor del mínimo.",
    prompt: "La calibración en {target} se pasa del objetivo. Prueba el descenso de gradiente con tasa {input} y registra el parámetro y la pérdida en cada paso para detectar oscilaciones.",
    task: "Minimiza (x−3)² desde x=11 con tasa de aprendizaje {input} y devuelve x tras cada uno de los tres pasos",
  },
  ko: {
    name: "경사 하강법",
    meaning: "손실을 줄이려고 기울기와 반대 방향으로 이동합니다. 학습률이 너무 높으면 최솟값을 중심으로 진동할 수 있습니다.",
    prompt: "{target} 보정 코드에서 목표값을 자꾸 지나쳐요. 경사 하강법의 학습률을 {input}로 두고 매 단계의 파라미터와 손실을 기록해 진동 여부를 확인해 주세요.",
    task: "x=11에서 학습률 {input}로 (x−3)²을 최소화하고 세 번의 갱신 직후 x를 각각 반환해 줘",
  },
  fr: {
    name: "Descente de gradient",
    meaning: "On avance à l’opposé du gradient pour réduire la perte. Un taux d’apprentissage trop élevé peut provoquer des oscillations autour du minimum.",
    prompt: "Le réglage en {target} dépasse la cible. Essaie la descente de gradient avec un pas de {input} et trace le paramètre et la perte à chaque mise à jour pour repérer les oscillations.",
    task: "Minimise (x−3)² à partir de x=11 avec un taux de {input} et renvoie x après chacun des trois pas",
  },
  tags: "Python PyTorch TensorFlow NumPy ML optimization loss",
  related: ['mean-squared-error', 'linear-regression', 'numerical-differentiation', 'softmax', 'sigmoid', 'relu'],
  trial: {
    variable: "rate",
    initial: 0.25,
    alternatives: {"1":[-5,11,-5],"0.5":[3,3,3]},
  },
  effect: [
    "Target x = 3. Starting at 11, the next positions are {0} → {1} → {2}.",
    "目标是 x = 3。从 11 出发，三步依次走到 {0} → {1} → {2}。",
    "目標は x = 3。11 から {0} → {1} → {2} と進みます。",
    "Objetivo x = 3. Desde 11: {0} → {1} → {2}.",
    "목표는 x = 3입니다. 11에서 {0} → {1} → {2}로 이동합니다.",
    "Cible : x = 3. En partant de 11 : {0} → {1} → {2}.",
  ],
  demo: (rate = 0.25) => {
    let position = 11
    return Array.from({ length: 3 }, () => {
      const gradient = 2 * (position - 3)
      position -= rate * gradient
      return position
    })
  },
  expected: [7, 5, 4],
} satisfies WordDefinition
