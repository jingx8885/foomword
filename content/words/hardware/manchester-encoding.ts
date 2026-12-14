import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 9,
  order: 46,
  en: {
    name: "Manchester Encoding",
    meaning: "A transition in the middle of each bit carries both timing and data information.",
    task: "Encode the bit string 10110 using the convention 0→01 and 1→10. Return a single string",
  },
  zh: {
    name: "曼彻斯特编码",
    meaning: "每个比特中点的电平跳变同时携带时钟与数据信息。",
    task: "采用 0→01、1→10 的约定编码位串 10110，返回拼接好的字符串",
  },
  ja: {
    name: "マンチェスター符号",
    meaning: "各ビットの中央で信号を反転し、タイミングとデータを一緒に伝えます。",
    task: "0→01、1→10 の規則で 10110 を符号化して一つの文字列で返して",
  },
  es: {
    name: "Codificación Manchester",
    meaning: "Una transición en mitad de cada bit transmite tanto datos como información de sincronización.",
    task: "Codifica 10110 con la convención 0→01 y 1→10 y devuelve una sola cadena",
  },
  ko: {
    name: "맨체스터 인코딩",
    meaning: "각 비트 중간의 신호 전환으로 타이밍과 데이터를 함께 전달합니다.",
    task: "0→01, 1→10 규칙으로 10110을 인코딩해 하나의 문자열로 반환해 줘",
  },
  fr: {
    name: "Codage Manchester",
    meaning: "Une transition au milieu de chaque bit transmet les données et la cadence.",
    task: "Encode 10110 avec la convention 0→01 et 1→10 et renvoie une seule chaîne",
  },
  tags: "digital communication line code clock data Verilog C",
  related: ['baud-rate', 'parity-bit', 'uart'],
  demo: () => [...'10110'].map(bit => bit === '0' ? '01' : '10').join(''),
  expected: '1001101001',
} satisfies WordDefinition
