import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 5,
  order: 5,
  en: {
    name: "Matrix Multiplication",
    meaning: "Each output entry is the dot product of a row of the first matrix and a column of the second.",
    prompt: "Batch predictions diverge from single-item results after the {target} refactor. Trace the shapes through matrix multiplication and add a non-square fixture that catches an accidental transpose.",
    task: "Multiply [[1,2],[3,4]] by [[2,0],[1,3]] in that order",
  },
  zh: {
    name: "矩阵乘法",
    meaning: "结果矩阵中的每个元素，都是左矩阵的一行与右矩阵的一列的点积。",
    prompt: "{target} 重构后，批量预测跟逐条跑出来的结果对不上。沿着矩阵乘法把各层维度列出来，用一组非方阵输入检查是不是多做了一次转置。",
    task: "按顺序将 [[1,2],[3,4]] 与 [[2,0],[1,3]] 相乘",
  },
  ja: {
    name: "行列の積",
    meaning: "左の行列の各行と右の行列の各列の内積が、結果の各成分になります。",
    prompt: "{target} の改修後に一括推論と単件推論がずれます。行列積の入出力の形状を追い、誤った転置を検出できる長方形行列のテストを追加してください。",
    task: "[[1,2],[3,4]] と [[2,0],[1,3]] をこの順に行列積で掛けて",
  },
  es: {
    name: "Multiplicación de matrices",
    meaning: "Cada entrada resulta del producto escalar de una fila de la primera matriz y una columna de la segunda.",
    prompt: "Tras refactorizar en {target}, la inferencia por lotes difiere de la individual. Revisa las dimensiones en cada multiplicación de matrices y prueba con matrices rectangulares para detectar una transposición accidental.",
    task: "Multiplica [[1,2],[3,4]] por [[2,0],[1,3]] en ese orden",
  },
  ko: {
    name: "행렬 곱셈",
    meaning: "왼쪽 행렬의 각 행과 오른쪽 행렬의 각 열을 내적해 결과 행렬의 원소를 구합니다.",
    prompt: "{target} 리팩터링 후 배치 예측과 개별 예측이 달라요. 행렬 곱셈 단계마다 차원을 추적하고 직사각 행렬로 잘못된 전치를 잡는 테스트를 추가해 주세요.",
    task: "[[1,2],[3,4]]와 [[2,0],[1,3]]의 행렬 곱을 이 순서로 계산해 줘",
  },
  fr: {
    name: "Produit matriciel",
    meaning: "Chaque coefficient est le produit scalaire d’une ligne de la première matrice et d’une colonne de la seconde.",
    prompt: "Depuis la refonte en {target}, les prédictions par lot divergent des prédictions unitaires. Suis les dimensions des produits matriciels et teste des matrices rectangulaires pour détecter une transposition involontaire.",
    task: "Multiplie [[1,2],[3,4]] par [[2,0],[1,3]] dans cet ordre",
  },
  tags: "Python NumPy MATLAB CUDA BLAS linear algebra matmul",
  related: ['determinant', 'eigenvalue', 'affine-transformation'],
  demo: () => {
    const left = [[1, 2], [3, 4]]
    const right = [[2, 0], [1, 3]]
    return left.map(row => right[0].map((_entry, column) =>
      row.reduce((sum, value, index) => sum + value * right[index][column], 0)))
  },
  expected: [[4, 6], [10, 12]],
} satisfies WordDefinition
