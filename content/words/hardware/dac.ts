import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 5,
  order: 7,
  en: {
    name: "DAC",
    meaning: "Turn a digital code into a corresponding analog output level.",
    prompt: "Derive the expected {target} DAC voltage from code and reference. State whether the denominator is the level count or maximum code before comparing endpoints.",
    task: "Simulate an 8-bit DAC with Vout = 4 × code / 256. Return volts for codes [0,64,128,192]",
  },
  zh: {
    name: "数模转换器",
    meaning: "将数字编码变成对应的模拟输出电平。",
    prompt: "{target} DAC 理论电压按码值和参考电压换算。先写清分母用总级数还是最大码，再核对两端输出。",
    task: "按 Vout = 4 × 编码 / 256 模拟 8 位 DAC，返回编码 [0,64,128,192] 对应的电压值，单位 V",
  },
  ja: {
    name: "D/A コンバーター",
    meaning: "デジタルコードに対応するアナログレベルを出力します。",
    prompt: "{target} の DAC で分母の規約を明示し両端電圧を確認してください。",
    task: "Vout = 4 × コード / 256 の 8 ビット DAC で [0,64,128,192] の電圧を V で返して",
  },
  es: {
    name: "Conversor digital-analógico",
    meaning: "Transforma un código digital en su nivel de salida analógico.",
    prompt: "Aclara el denominador del DAC en {target} y contrasta los voltajes extremos.",
    task: "Simula un DAC de 8 bits con Vout = 4 × código / 256 y devuelve los voltios de [0,64,128,192]",
  },
  ko: {
    name: "디지털 아날로그 변환기",
    meaning: "디지털 코드를 그에 맞는 아날로그 출력으로 변환합니다.",
    prompt: "{target} DAC 분모 기준을 명시하고 양끝 출력 전압을 확인해 주세요.",
    task: "Vout = 4 × 코드 / 256인 8비트 DAC에서 [0,64,128,192]의 전압을 V로 반환해 줘",
  },
  fr: {
    name: "Convertisseur numérique-analogique",
    meaning: "Un code numérique détermine le niveau de sortie analogique.",
    prompt: "Précise le dénominateur du CNA en {target} et contrôle les tensions aux bornes.",
    task: "Simule un CNA 8 bits où Vout = 4 × code / 256 et renvoie les tensions en V pour [0,64,128,192]",
  },
  tags: "Arduino C audio digital to analog converter signal",
  related: ['adc', 'sampling-rate', 'bit-depth', 'oversampling'],
  demo: () => [0, 64, 128, 192].map(code => 4 * code / 256),
  expected: [0, 1, 2, 3],
} satisfies WordDefinition
