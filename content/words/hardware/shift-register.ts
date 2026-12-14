import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 9,
  order: 16,
  en: {
    name: "Shift Register",
    meaning: "A row of stored bits shifts by one position on each clock, accepting a new bit at one end.",
    prompt: "Our {target} LED sequence appears reversed. Trace the shift register after each incoming bit and confirm which end receives the new bit.",
    task: "Start at 0000, shift left once per input bit in 10110 and insert each bit on the right. Return the final four bits",
  },
  zh: {
    name: "移位寄存器",
    meaning: "每拍将一排已存储的位移动一格，并在一端接收新位。",
    prompt: "{target} 流水灯显示顺序反了。逐位记录移位寄存器内容，确认新位是从哪一端进来的。",
    task: "初值为 0000，依次输入 10110，每次左移一位并从右侧移入新位，返回最终四位",
  },
  ja: {
    name: "シフトレジスタ",
    meaning: "クロックごとにビット列を一つずらし、端に新しいビットを入れます。",
    prompt: "{target} の LED 用シフトレジスタを 1 ビットごとに追い入力端を確認してください。",
    task: "0000 から 10110 を順に入力し、毎回左へシフトして右から新しいビットを入れ、最後の 4 桁を返して",
  },
  es: {
    name: "Registro de desplazamiento",
    meaning: "En cada ciclo los bits se desplazan una posición y entra un bit por un extremo.",
    prompt: "Traza en {target} el registro LED tras cada bit y verifica el extremo de entrada.",
    task: "Desde 0000 desplaza a la izquierda e inserta a la derecha cada bit de 10110. Devuelve los cuatro bits finales",
  },
  ko: {
    name: "시프트 레지스터",
    meaning: "클록마다 비트를 한 칸씩 옮기고 한쪽 끝에 새 비트를 넣습니다.",
    prompt: "{target} LED 시프트 레지스터의 비트별 상태와 입력 방향을 확인해 주세요.",
    task: "0000에서 시작해 10110을 순서대로 입력하며 매번 왼쪽으로 밀고 오른쪽에 새 비트를 넣은 최종 네 자리를 반환해 줘",
  },
  fr: {
    name: "Registre à décalage",
    meaning: "À chaque cycle les bits se décalent d’une position et un bit entre à une extrémité.",
    prompt: "En {target} trace le registre LED après chaque bit et vérifie le sens d’entrée.",
    task: "Depuis 0000, décale à gauche et insère à droite chaque bit de 10110. Renvoie les quatre bits finaux",
  },
  tags: "Verilog VHDL FPGA SIPO shift serial logic",
  related: ['logic-gate', 'multiplexer', 'd-flip-flop'],
  demo: () => {
    let register = 0
    for (const bit of '10110') register = ((register << 1) | Number(bit)) & 0b1111
    return register.toString(2).padStart(4, '0')
  },
  expected: '0110',
} satisfies WordDefinition
