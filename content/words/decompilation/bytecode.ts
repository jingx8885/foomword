import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 3,
  order: 6,
  en: {
    name: "Bytecode",
    meaning: "A compact instruction format for a virtual machine.",
    prompt: "Add a stepper to our {target} arithmetic bytecode lesson. Show the accumulator after each step and stop at an unknown token with its position.",
    task: "Run [2,1,1,2] from zero with toy bytecodes 1=add 3 and 2=double. Return each new value",
  },
  zh: {
    name: "字节码",
    meaning: "供虚拟机执行的紧凑指令格式。",
    prompt: "{target} 算术字节码课堂加个单步面板。每步显示累加器值，碰到未知编号停下来指出位置。",
    task: "初值为 0，教学字节码 1 表示加 3，2 表示翻倍。执行 [2,1,1,2]，返回每一步的新值",
  },
  ja: {
    name: "バイトコード",
    meaning: "仮想マシン向けのコンパクトな命令形式です。",
    prompt: "{target} の算術教材で各命令の累積値を示し未知の番号で停止してください。",
    task: "初期値 0 から 1 は 3 を加算、2 は 2 倍として [2,1,1,2] を実行し、各段階の値を返して",
  },
  es: {
    name: "Código de bytes",
    meaning: "Es un formato compacto de instrucciones para una máquina virtual.",
    prompt: "En {target} muestra el acumulador de la lección paso a paso y señala códigos desconocidos.",
    task: "Desde 0 ejecuta [2,1,1,2] con 1 para sumar 3 y 2 para duplicar. Devuelve cada valor obtenido",
  },
  ko: {
    name: "바이트코드",
    meaning: "가상 머신용으로 만든 간결한 명령어 형식입니다.",
    prompt: "{target} 산수 교재의 단계별 누산값을 보여 주고 모르는 코드에서 멈춰 주세요.",
    task: "0에서 시작해 1은 3 더하기, 2는 두 배로 하기로 정하고 [2,1,1,2]의 각 단계 값을 반환해 줘",
  },
  fr: {
    name: "Bytecode",
    meaning: "Ce format compact représente les instructions d’une machine virtuelle.",
    prompt: "En {target} affiche l’accumulateur pédagogique à chaque étape et signale tout code inconnu.",
    task: "Pars de 0 et exécute [2,1,1,2] où 1 ajoute 3 et 2 double la valeur. Renvoie chaque résultat",
  },
  tags: "Java JVM Python Lua Kotlin VM interpreter",
  related: ['opcode', 'operand', 'stack-machine'],
  demo: () => {
    let state = 0
    return [2, 1, 1, 2].map(code => {
      state = code === 1 ? state + 3 : state * 2
      return state
    })
  },
  expected: [0, 3, 6, 12],
} satisfies WordDefinition
