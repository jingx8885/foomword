import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 3,
  order: 48,
  en: {
    name: "PCB",
    meaning: "A printed circuit board supports components and connects them through conductive traces.",
    task: "Compute the total trace length in mm for the PCB path [(1,1),(1,6),(4,6),(4,8)] using straight segments",
  },
  zh: {
    name: "印制电路板",
    meaning: "印制电路板承载元件，用导电走线将它们连接起来。",
    task: "电路板上走线依次直线连接 [(1,1),(1,6),(4,6),(4,8)]，坐标单位为 mm，求走线总长度",
  },
  ja: {
    name: "プリント基板",
    meaning: "部品を載せて導電パターンで接続する基板です。",
    task: "基板上の点 [(1,1),(1,6),(4,6),(4,8)] を順番に直線でつなぎ、配線の合計長を mm で求めて。座標は mm とする",
  },
  es: {
    name: "Placa de circuito impreso",
    meaning: "Una placa de circuito impreso sostiene componentes y los conecta mediante pistas conductoras.",
    task: "Calcula la longitud total en mm de la pista que une [(1,1),(1,6),(4,6),(4,8)] mediante tramos rectos con coordenadas en mm",
  },
  ko: {
    name: "인쇄 회로 기판",
    meaning: "기판 위에 부품을 올리고 전도성 배선으로 연결합니다.",
    task: "mm 단위의 좌표 [(1,1),(1,6),(4,6),(4,8)]를 차례로 직선으로 이은 PCB 배선의 전체 길이를 mm로 구해 줘",
  },
  fr: {
    name: "Circuit imprimé",
    meaning: "Le circuit imprimé porte les composants et les relie par des pistes conductrices.",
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
