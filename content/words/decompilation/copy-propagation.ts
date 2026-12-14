import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 6,
  order: 24,
  en: {
    name: "Copy Propagation",
    meaning: "Replace a temporary copy with its source when both still hold the same value.",
    prompt: "Remove the redundant price alias from the {target} arithmetic lesson only while both names still hold the same value. Test a later reassignment.",
    task: "After tmp=price with no later writes, rewrite “return tmp + tax” without the copy",
  },
  zh: {
    name: "复制传播",
    meaning: "临时副本与原变量仍然相等时，直接用原变量替换副本。",
    prompt: "{target} 课堂算式里 tmp 只是 price 的副本。两者没变时可直接替换，补一个中途重新赋值的反例。",
    task: "执行 tmp=price 后两者都未改写，去掉“return tmp + tax”中的副本",
  },
  ja: {
    name: "コピー伝播",
    meaning: "値が同じ間は一時的なコピーを元の変数に置き換えます。",
    prompt: "{target} で tmp と price が同じ間だけ置換し再代入を試してください。",
    task: "tmp=price の後に書き込みがないとき、「return tmp + tax」からコピーを取り除いて",
  },
  es: {
    name: "Propagación de copias",
    meaning: "Sustituye una copia temporal por su origen mientras los valores coincidan.",
    prompt: "En {target} sustituye tmp por price solo mientras coincidan y prueba una reasignación.",
    task: "Tras tmp=price sin más escrituras, reescribe «return tmp + tax» sin la copia",
  },
  ko: {
    name: "복사 전파",
    meaning: "두 값이 같은 동안 임시 복사본을 원본으로 대체합니다.",
    prompt: "{target}에서 tmp와 price가 같을 때만 치환하고 재할당 예를 검사해 주세요.",
    task: "tmp=price 이후 쓰기가 없을 때 “return tmp + tax”에서 복사본을 없애 줘",
  },
  fr: {
    name: "Propagation de copies",
    meaning: "Une copie temporaire peut être remplacée par sa source tant que les valeurs sont identiques.",
    prompt: "En {target} remplace tmp par price tant qu’ils coïncident et teste une réaffectation.",
    task: "Après tmp=price sans autre écriture, réécris « return tmp + tax » sans la copie",
  },
  tags: "compiler optimization IR SSA Java C++",
  related: ['constant-folding', 'constant-propagation'],
  demo: () => {
    const [copy, original] = 'tmp=price'.split('=')
    return 'return tmp + tax'.split(' ').map(token => token === copy ? original : token).join(' ')
  },
  expected: 'return price + tax',
} satisfies WordDefinition
