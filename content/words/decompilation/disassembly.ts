import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 7,
  order: 3,
  en: {
    name: "Disassembly",
    meaning: "Translate encoded instructions into readable operation names and operands.",
    prompt: "The {target} toy interpreter stores two bytes per classroom instruction. Display offsets and readable mnemonics, and flag a trailing incomplete pair.",
    task: "Decode [1,6,2,0] in pairs using 1=LOAD and 2=SHOW, with the second byte as operand",
  },
  zh: {
    name: "反汇编",
    meaning: "把编码后的指令翻译成可读的操作名和操作数。",
    prompt: "{target} 教学解释器每条指令占两个字节。列表中显示偏移和助记符，末尾不足两个字节时标出残缺记录。",
    task: "每两个字节一组解读 [1,6,2,0]，1 表示 LOAD，2 表示 SHOW，第二个字节是操作数",
  },
  ja: {
    name: "逆アセンブル",
    meaning: "符号化された命令を、読める命令名とオペランドに変換します。",
    prompt: "{target} の教材の 2 バイト命令に位置と名前を付け末尾の不足を示してください。",
    task: "[1,6,2,0] を 2 バイトずつ読み、先頭を 1=LOAD、2=SHOW、次をオペランドとして復号して",
  },
  es: {
    name: "Desensamblado",
    meaning: "Traduce instrucciones codificadas a nombres de operaciones y operandos legibles.",
    prompt: "En {target} muestra posición y nombre de cada instrucción didáctica de dos bytes e indica pares incompletos.",
    task: "Decodifica [1,6,2,0] por parejas con 1=LOAD, 2=SHOW y el segundo byte como operando",
  },
  ko: {
    name: "디스어셈블",
    meaning: "인코딩된 명령어를 읽기 쉬운 연산 이름과 피연산자로 바꿉니다.",
    prompt: "{target} 교재의 2바이트 명령에 위치와 이름을 붙이고 불완전한 쌍을 표시해 주세요.",
    task: "[1,6,2,0]을 두 바이트씩 읽어 첫 바이트는 1=LOAD, 2=SHOW로, 둘째는 피연산자로 해석해 줘",
  },
  fr: {
    name: "Désassemblage",
    meaning: "Le désassemblage traduit des instructions codées en opérations et opérandes lisibles.",
    prompt: "En {target} affiche positions et noms des instructions pédagogiques de deux octets et signale les paires incomplètes.",
    task: "Décode [1,6,2,0] par paires avec 1=LOAD, 2=SHOW et le deuxième octet comme opérande",
  },
  tags: "Assembly Python VM mnemonic instruction",
  related: ['decompilation', 'pseudocode', 'intermediate-representation'],
  demo: () => {
    const bytes = [1, 6, 2, 0]
    const names = new Map([[1, 'LOAD'], [2, 'SHOW']])
    const lines = []
    for (let offset = 0; offset < bytes.length; offset += 2) {
      lines.push(`${names.get(bytes[offset])} ${bytes[offset + 1]}`)
    }
    return lines
  },
  expected: ['LOAD 6', 'SHOW 0'],
} satisfies WordDefinition
