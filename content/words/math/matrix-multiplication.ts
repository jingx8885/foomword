import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 5,
  order: 5,
  en: {
    name: "Matrix Multiplication",
    meaning: "Each output entry is the dot product of a row of the first matrix and a column of the second.",
    task: "Multiply [[1,2],[3,4]] by [[2,0],[1,3]] in that order",
  },
  zh: {
    name: "矩阵乘法",
    meaning: "结果矩阵中的每个元素，都是左矩阵的一行与右矩阵的一列的点积。",
    task: "按顺序将 [[1,2],[3,4]] 与 [[2,0],[1,3]] 相乘",
  },
  ja: {
    name: "行列の積",
    meaning: "左の行列の各行と右の行列の各列の内積が、結果の各成分になります。",
    task: "[[1,2],[3,4]] と [[2,0],[1,3]] をこの順に行列積で掛けて",
  },
  es: {
    name: "Multiplicación de matrices",
    meaning: "Cada entrada resulta del producto escalar de una fila de la primera matriz y una columna de la segunda.",
    task: "Multiplica [[1,2],[3,4]] por [[2,0],[1,3]] en ese orden",
  },
  ko: {
    name: "행렬 곱셈",
    meaning: "왼쪽 행렬의 각 행과 오른쪽 행렬의 각 열을 내적해 결과 행렬의 원소를 구합니다.",
    task: "[[1,2],[3,4]]와 [[2,0],[1,3]]의 행렬 곱을 이 순서로 계산해 줘",
  },
  fr: {
    name: "Produit matriciel",
    meaning: "Chaque coefficient est le produit scalaire d’une ligne de la première matrice et d’une colonne de la seconde.",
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
