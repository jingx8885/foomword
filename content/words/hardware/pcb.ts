import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 3,
  order: 48,
  en: {
    name: "PCB",
    meaning: "A printed circuit board supports components and connects them through conductive traces.",
    prompt: "The {target} board viewer reports straight-line distance only. Sum the lengths of all routed PCB segments and preserve the board’s unit scale.",
    task: "Compute the total trace length in mm for the PCB path [(1,1),(1,6),(4,6),(4,8)] using straight segments",
  },
  zh: {
    name: "印制电路板",
    meaning: "印制电路板承载元件，用导电走线将它们连接起来。",
    prompt: "{target} 电路板查看器只算了首尾直线距离。沿 PCB 实际走线路径逐段求和，保留板图原单位。",
    task: "电路板上走线依次直线连接 [(1,1),(1,6),(4,6),(4,8)]，坐标单位为 mm，求走线总长度",
  },
  ja: {
    name: "プリント基板",
    meaning: "部品を載せて導電パターンで接続する基板です。",
    prompt: "{target} で基板配線の各区間を合計し元の単位を保ってください。",
    task: "基板上の点 [(1,1),(1,6),(4,6),(4,8)] を順番に直線でつなぎ、配線の合計長を mm で求めて。座標は mm とする",
  },
  es: {
    name: "Placa de circuito impreso",
    meaning: "Una placa de circuito impreso sostiene componentes y los conecta mediante pistas conductoras.",
    prompt: "En {target} suma todos los segmentos de la pista PCB con sus unidades originales.",
    task: "Calcula la longitud total en mm de la pista que une [(1,1),(1,6),(4,6),(4,8)] mediante tramos rectos con coordenadas en mm",
  },
  ko: {
    name: "인쇄 회로 기판",
    meaning: "기판 위에 부품을 올리고 전도성 배선으로 연결합니다.",
    prompt: "{target}에서 PCB 배선 구간별 길이를 합하고 단위를 유지해 주세요.",
    task: "mm 단위의 좌표 [(1,1),(1,6),(4,6),(4,8)]를 차례로 직선으로 이은 PCB 배선의 전체 길이를 mm로 구해 줘",
  },
  fr: {
    name: "Circuit imprimé",
    meaning: "Le circuit imprimé porte les composants et les relie par des pistes conductrices.",
    prompt: "En {target} additionne les segments de piste du circuit imprimé dans l’unité d’origine.",
    task: "Calcule en mm la longueur de la piste reliant [(1,1),(1,6),(4,6),(4,8)] par des segments droits, avec les coordonnées en mm",
  },
  tags: "printed circuit board KiCad routing trace layout EDA",
  related: ['power-budget', 'ohms-law'],
  demo: () => {
    const points = [[1, 1], [1, 6], [4, 6], [4, 8]]
    return points.slice(1).reduce((sum, [left, top], index) => {
      const [previousLeft, previousTop] = points[index]
      return sum + Math.hypot(left - previousLeft, top - previousTop)
    }, 0)
  },
  expected: 10,
} satisfies WordDefinition
