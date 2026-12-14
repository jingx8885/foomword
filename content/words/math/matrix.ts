import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Matrix",
    meaning: "A rectangular array of values indexed by row and column.",
    prompt: "Our {target} feature import swapped samples and features. Transpose the matrix, preserve column names and reject ragged rows.",
    task: "transpose [[1,2,3],[4,5,6]]",
  },
  zh: {
    name: "矩阵",
    meaning: "按行和列排列的矩形数表。",
    prompt: "{target} 导入的特征表把样本和特征两个轴弄反了。转置矩阵，保留字段名，遇到长度不一致的行直接报错。",
    task: "transpose [[1,2,3],[4,5,6]]",
  },
  ja: {
    name: "行列",
    meaning: "行と列で表す長方形の数表です。",
    prompt: "{target} で入れ替わった特徴表を転置し、列名を保ち不揃いな行を拒否してください。",
    task: "transpose [[1,2,3],[4,5,6]]",
  },
  es: {
    name: "Matriz",
    meaning: "Tabla rectangular de filas y columnas.",
    prompt: "Transpón la matriz en {target}, conserva nombres y rechaza filas desiguales.",
    task: "transpose [[1,2,3],[4,5,6]]",
  },
  ko: {
    name: "행렬",
    meaning: "행과 열로 구성한 직사각형 배열이에요.",
    prompt: "{target}에서 뒤바뀐 특성표를 전치하고 이름을 유지하며 길이가 다른 행을 거부해 주세요.",
    task: "transpose [[1,2,3],[4,5,6]]",
  },
  fr: {
    name: "Matrice",
    meaning: "Tableau rectangulaire en lignes et colonnes.",
    prompt: "Transpose la matrice en {target}, garde les noms et refuse les lignes inégales.",
    task: "transpose [[1,2,3],[4,5,6]]",
  },
  tags: "row column tensor shape 矩阵",
  related: ['vector', 'dot-product', 'vector-normalization'],
  demo: () => {
    const rows = [[1,2,3],[4,5,6]]
    return rows[0].map((_,column) => rows.map(row => row[column]))
  },
  expected: [[1,4],[2,5],[3,6]],
} satisfies WordDefinition
