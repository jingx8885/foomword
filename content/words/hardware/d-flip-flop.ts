import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 8,
  order: 19,
  en: {
    name: "D Flip-Flop",
    meaning: "Store one bit by sampling the D input at the active clock edge and holding it between edges.",
    prompt: "In the {target} timing viewer, update Q only on rising clock edges. Verify D changes between edges leave Q stable.",
    task: "Start Q at 0. Sample D=110000 on rising edges of CLK=011011. Return Q at each tick as a string",
  },
  zh: {
    name: "D 触发器",
    meaning: "在有效时钟沿采样 D 输入，并将这一位保持到下个有效沿。",
    prompt: "{target} 时序查看器里 Q 只能在时钟上升沿更新。两个边沿之间 D 改变时，Q 应保持原值。",
    task: "Q 初值为 0，在 CLK=011011 的上升沿采样 D=110000，返回各拍 Q 拼成的位串",
  },
  ja: {
    name: "D フリップフロップ",
    meaning: "有効なクロックエッジで D を取り込み、次のエッジまで 1 ビットを保持します。",
    prompt: "{target} で立ち上がりだけ Q を更新し、間の D の変化では保持してください。",
    task: "Q の初期値を 0、CLK=011011 の立ち上がりで D=110000 を読み、各拍の Q をビット列で返して",
  },
  es: {
    name: "Biestable D",
    meaning: "Captura un bit de D en el flanco activo del reloj y lo mantiene entre flancos.",
    prompt: "En {target} actualiza Q solo en flancos ascendentes y mantenlo entre ellos.",
    task: "Con Q inicial 0, muestrea D=110000 en los flancos de subida de CLK=011011. Devuelve Q en cada paso como cadena",
  },
  ko: {
    name: "D 플립플롭",
    meaning: "유효 클록 에지에서 D를 읽고 다음 에지까지 한 비트를 유지합니다.",
    prompt: "{target}에서 상승 에지에서만 Q를 바꾸고 중간 D 변화는 무시해 주세요.",
    task: "Q 초깃값 0에서 CLK=011011의 상승 에지마다 D=110000을 읽고 각 틱의 Q를 문자열로 반환해 줘",
  },
  fr: {
    name: "Bascule D",
    meaning: "Elle capture un bit de D sur le front actif de l’horloge et le conserve entre deux fronts.",
    prompt: "En {target} actualise Q au front montant seulement et garde sa valeur entre deux fronts.",
    task: "Avec Q initial à 0, échantillonne D=110000 sur les fronts montants de CLK=011011. Renvoie la chaîne des Q à chaque pas",
  },
  tags: "DFF clock Verilog VHDL FPGA register digital logic",
  related: ['shift-register', 'logic-gate', 'multiplexer'],
  demo: () => {
    const clock = '011011'
    const data = '110000'
    let output = '0'
    return [...clock].map((bit, index) => {
      if (clock[index - 1] === '0' && bit === '1') output = data[index]
      return output
    }).join('')
  },
  expected: '011100',
} satisfies WordDefinition
