import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Loop",
    meaning: "Repeats an operation while a condition holds or for each item.",
    prompt: "Our {target} importer keeps reading past the first blank line. Stop the loop there and report how many rows were processed.",
    task: "Read A, B, a blank and C. Stop at the blank and count processed rows.",
  },
  zh: {
    name: "循环",
    meaning: "按条件反复执行操作，或逐个处理一组元素。",
    prompt: "{target} 导入器读到表格末尾的空行还在往下扫。遇到第一条空行就退出循环，返回已经处理的行数。",
    task: "依次读 A、B、空行、C，遇空行停止并计数。",
  },
  ja: {
    name: "ループ",
    meaning: "条件や要素に応じて処理を繰り返します。",
    prompt: "{target} の取込ループを最初の空行で終了し、処理済み件数を返してください。",
    task: "A、B、空行、C を空行まで数えます。",
  },
  es: {
    name: "Bucle",
    meaning: "Repite operaciones por condición o por elemento.",
    prompt: "Detén el bucle del importador en {target} en la primera línea vacía y devuelve cuántas filas procesó.",
    task: "Lee A, B, vacío y C hasta el vacío.",
  },
  ko: {
    name: "반복문",
    meaning: "조건이나 항목에 따라 동작을 반복해요.",
    prompt: "{target} 가져오기 반복문에서 첫 빈 줄을 만나면 멈추고 처리한 행 수를 돌려주세요.",
    task: "A, B, 빈 줄, C를 빈 줄까지 셉니다.",
  },
  fr: {
    name: "Boucle",
    meaning: "Répète une opération selon une condition ou pour chaque élément.",
    prompt: "Arrête la boucle d’import en {target} à la première ligne vide et renvoie le nombre de lignes traitées.",
    task: "Lis A, B, vide, C jusqu’au vide.",
  },
  tags: "for while iteration break continue 循环",
  related: ['function', 'conditional', 'assignment'],
  effect: [
    "Processed {value} rows. The blank line stops the loop before C.",
    "处理了 {value} 行。遇到空行就停止，C 没被读取。",
    "{value} 行で停止し、C は読みません。",
    "Se procesan {value} filas. No se lee C.",
    "{value}행 처리 후 멈춰 C는 읽지 않습니다.",
    "{value} lignes traitées. C n’est pas lu.",
  ],
  demo: () => {
    let processed = 0
    for (const row of ['A', 'B', '', 'C']) {
      if (!row) break
      processed++
    }
    return processed
  },
  expected: 2,
} satisfies WordDefinition
