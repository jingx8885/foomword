import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 9,
  order: 10,
  en: {
    name: "Eigenvalue",
    meaning: "A matrix multiplies a nonzero eigenvector by this scalar without moving it off its line.",
    prompt: "The PCA dashboard says the first component explains almost everything. Recompute the covariance eigenvalues in {target}, sort them and check the displayed share against the largest eigenvalue divided by their sum.",
    task: "For matrix [[3,1],[1,3]] and eigenvector [1,1], compute the eigenvalue from the transformed vector",
  },
  zh: {
    name: "特征值",
    meaning: "矩阵作用在非零特征向量上，结果是原向量乘以一个标量，这个标量就是特征值。",
    prompt: "PCA 看板上第一主成分几乎占了全部方差。用 {target} 重新算一遍协方差矩阵的特征值，按大小排序，核对最大值占总和的比例和页面是否一致。",
    task: "给定矩阵 [[3,1],[1,3]] 和特征向量 [1,1]，从变换后的向量计算特征值",
  },
  ja: {
    name: "固有値",
    meaning: "行列を固有ベクトルに作用させたとき、そのベクトルに掛かる倍率です。",
    prompt: "PCA の画面で第 1 主成分の寄与率が高すぎます。{target} で共分散行列の固有値を再計算して並べ、最大固有値を総和で割った値と表示を照合してください。",
    task: "行列 [[3,1],[1,3]] で固有ベクトル [1,1] を変換し、結果から固有値を求めて",
  },
  es: {
    name: "Valor propio",
    meaning: "Es el factor por el que una matriz multiplica un vector propio no nulo sin sacarlo de su recta.",
    prompt: "El panel de PCA atribuye casi toda la varianza al primer componente. Recalcula y ordena los autovalores de la covarianza en {target} y contrasta la proporción del mayor sobre el total.",
    task: "Transforma el vector propio [1,1] con la matriz [[3,1],[1,3]] y deduce el valor propio",
  },
  ko: {
    name: "고윳값",
    meaning: "행렬이 고유벡터를 같은 직선 위에 유지하면서 곱하는 배율입니다.",
    prompt: "PCA 화면에서 첫 성분의 설명력이 지나치게 높아요. {target}로 공분산 행렬의 고유값을 다시 구해 정렬하고 최댓값을 합으로 나눈 비율이 표시값과 일치하는지 봐 주세요.",
    task: "행렬 [[3,1],[1,3]]으로 고유벡터 [1,1]을 변환하고 결과에서 고윳값을 구해 줘",
  },
  fr: {
    name: "Valeur propre",
    meaning: "C’est le facteur par lequel une matrice multiplie un vecteur propre sans le faire sortir de sa droite.",
    prompt: "Le tableau d’ACP attribue presque toute la variance au premier axe. Recalcule et trie les valeurs propres de la covariance en {target} et compare la part de la plus grande au chiffre affiché.",
    task: "Transforme le vecteur propre [1,1] par la matrice [[3,1],[1,3]] et déduis la valeur propre",
  },
  tags: "Python NumPy MATLAB Julia linear algebra eigendecomposition",
  related: ['matrix-multiplication', 'determinant', 'affine-transformation'],
  demo: () => {
    const vector = [1, 1]
    const transformed = [[3, 1], [1, 3]].map(row =>
      row.reduce((sum, value, index) => sum + value * vector[index], 0))
    return transformed[0] / vector[0]
  },
  expected: 4,
} satisfies WordDefinition
