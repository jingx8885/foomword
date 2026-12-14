import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 1,
  order: 6,
  en: {
    name: "ADC",
    meaning: "Sample an analog voltage and express it as a digital code with a limited number of bits.",
    prompt: "Check the {target} voltage-to-ADC conversion at zero, midpoint and full scale. Clamp to the valid code range so the top endpoint cannot overflow.",
    task: "Model a 10-bit ADC with 1024 equal bins over 0–4 V. Return codes for [0,1,2,4] V, capping at 1023",
  },
  zh: {
    name: "模数转换器",
    meaning: "对模拟电压采样，用有限位数的数字编码表示读数。",
    prompt: "给 {target} 电压转 ADC 码加零点、中点和满量程测试。输出限制在合法码值内，满量程不能多出一档。",
    task: "将 0 至 4 V 等分为 1024 档，模拟 10 位 ADC。求 [0,1,2,4] V 的编码，最大值为 1023",
  },
  ja: {
    name: "A/D コンバーター",
    meaning: "アナログ電圧をサンプリングして有限ビットの数値に変換します。",
    prompt: "{target} の ADC を 0、中間、最大で試し上限コードを超えないようにしてください。",
    task: "0～4 V を 1024 等分した 10 ビット ADC を模擬して。上限 1023 として [0,1,2,4] V のコードを返して",
  },
  es: {
    name: "Conversor analógico-digital",
    meaning: "Convierte una muestra de tensión analógica en un código digital de un número limitado de bits.",
    prompt: "En {target} prueba ADC en cero, mitad y fondo de escala sin exceder el código máximo.",
    task: "Simula un ADC de 10 bits con 1024 intervalos iguales entre 0 y 4 V. Devuelve los códigos de [0,1,2,4] V con máximo 1023",
  },
  ko: {
    name: "아날로그 디지털 변환기",
    meaning: "아날로그 전압을 샘플링해 제한된 비트 수의 디지털 코드로 표현합니다.",
    prompt: "{target} ADC의 0, 중간, 최댓값을 검사하고 코드 범위를 제한해 주세요.",
    task: "0~4 V를 1024등분한 10비트 ADC에서 최댓값을 1023으로 두고 [0,1,2,4] V의 코드를 반환해 줘",
  },
  fr: {
    name: "Convertisseur analogique-numérique",
    meaning: "Une tension analogique échantillonnée devient un code numérique de largeur limitée.",
    prompt: "En {target} teste le CAN à zéro, mi-échelle et pleine échelle sans dépasser le code maximal.",
    task: "Simule un CAN 10 bits avec 1024 intervalles égaux entre 0 et 4 V. Renvoie les codes de [0,1,2,4] V en limitant à 1023",
  },
  tags: "Arduino C MicroPython analog to digital converter sensor quantization",
  related: ['dac', 'sampling-rate', 'bit-depth', 'oversampling', 'hysteresis', 'pid-controller'],
  demo: () => [0, 1, 2, 4].map(volts => Math.min(1023, Math.floor(volts / 4 * 1024))),
  expected: [0, 256, 512, 1023],
} satisfies WordDefinition
