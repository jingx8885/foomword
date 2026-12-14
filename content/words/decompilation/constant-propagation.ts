import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 5,
  order: 23,
  en: {
    name: "Constant Propagation",
    meaning: "Replace a read with a literal when the variable is known to hold that constant.",
    prompt: "Substitute fixed rate and fee values into the {target} price worksheet. Stop substitution when a field is reassigned.",
    task: "Given rate=3 and fee=2, substitute both constants into “qty * rate + fee”",
  },
  zh: {
    name: "常量传播",
    meaning: "如果已知变量始终取某个常量，就把读取该变量的地方换成常量。",
    prompt: "{target} 价格练习中把已知的费率和手续费代入后续公式，重新赋值后别再沿用旧常量。",
    task: "已知 rate=3、fee=2，把两个常量代入“qty * rate + fee”",
  },
  ja: {
    name: "定数伝播",
    meaning: "変数の値が定数と分かる場所で読み取りをその定数に置き換えます。",
    prompt: "{target} で固定料率と料金を代入し再代入後は古い値を使わないでください。",
    task: "rate=3、fee=2 を「qty * rate + fee」に代入して",
  },
  es: {
    name: "Propagación de constantes",
    meaning: "Sustituye una lectura de variable por su valor constante conocido.",
    prompt: "Sustituye tarifa y cuota en {target} hasta que reciban un valor nuevo.",
    task: "Sustituye rate=3 y fee=2 en «qty * rate + fee»",
  },
  ko: {
    name: "상수 전파",
    meaning: "변수의 값이 상수로 알려진 곳에서 참조를 그 상수로 바꿉니다.",
    prompt: "{target}에서 고정 요율과 수수료를 대입하고 재할당 후 이전 값은 쓰지 마세요.",
    task: "“qty * rate + fee”에 rate=3과 fee=2를 대입해 줘",
  },
  fr: {
    name: "Propagation de constantes",
    meaning: "Une lecture de variable est remplacée par sa valeur constante connue.",
    prompt: "En {target} propage taux et frais fixes jusqu’à une nouvelle affectation.",
    task: "Substitue rate=3 et fee=2 dans « qty * rate + fee »",
  },
  tags: "data flow optimization LLVM compiler C",
  related: ['constant-folding', 'copy-propagation'],
  demo: () => {
    const values = new Map([['rate', 3], ['fee', 2]])
    return 'qty * rate + fee'.split(' ').map(token => values.get(token) ?? token).join(' ')
  },
  expected: 'qty * 3 + 2',
} satisfies WordDefinition
