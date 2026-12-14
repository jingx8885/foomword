import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 5,
  order: 3,
  en: {
    name: "Support Vector",
    meaning: "A training point that helps fix the decision boundary of a support vector machine.",
    task: "For a 1D hard-margin SVM with negative class [−5,−2] and positive class [2,6], return the closest opposite-class pair in that order",
  },
  zh: {
    name: "支持向量",
    meaning: "在支持向量机中，参与确定分类边界的训练样本。",
    task: "一维硬间隔 SVM 的负类为 [−5,−2]、正类为 [2,6]，按负、正顺序返回最接近的一对异类样本",
  },
  ja: {
    name: "サポートベクトル",
    meaning: "サポートベクターマシンの決定境界を定める学習データの点です。",
    task: "1 次元のハードマージン SVM で負例 [−5,−2] と正例 [2,6] から最も近い異なるクラスの 2 点を負、正の順で返して",
  },
  es: {
    name: "Vector de soporte",
    meaning: "Es un ejemplo de entrenamiento que contribuye a fijar la frontera de decisión de una SVM.",
    task: "Para una SVM 1D de margen duro con negativos [−5,−2] y positivos [2,6], devuelve el par de clases opuestas más cercano, negativo primero",
  },
  ko: {
    name: "서포트 벡터",
    meaning: "서포트 벡터 머신의 결정 경계를 정하는 데 기여하는 학습 표본입니다.",
    task: "1차원 하드 마진 SVM에서 음성 [−5,−2]와 양성 [2,6] 사이에 가장 가까운 두 점을 음성, 양성 순서로 반환해 줘",
  },
  fr: {
    name: "Vecteur de support",
    meaning: "Ce point d’apprentissage contribue à fixer la frontière de décision d’une SVM.",
    task: "Pour une SVM 1D à marge dure de classes négative [−5,−2] et positive [2,6], renvoie la paire de classes opposées la plus proche, point négatif en premier",
  },
  tags: "Python scikit-learn SVM margin classification ML",
  related: ['nearest-neighbor', 'euclidean-distance'],
  demo: () => {
    const negative = [-5, -2]
    const positive = [2, 6]
    return [Math.max(...negative), Math.min(...positive)]
  },
  expected: [-2, 2],
} satisfies WordDefinition
