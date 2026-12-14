import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 3,
  order: 39,
  en: {
    name: "Bit Depth",
    meaning: "The number of bits per sample determines how many different values a sample can represent.",
    prompt: "Our {target} display tool confuses level count with the maximum code. Show both for 8, 12 and 16 bits and verify the off-by-one difference.",
    task: "Return the number of distinct sample codes for bit depths [8,12,16]",
  },
  zh: {
    name: "位深度",
    meaning: "每个样本使用的位数，决定了样本能表示多少个不同的值。",
    prompt: "{target} 显示工具把可用级数和最大码值混淆了。对 8、12、16 位分别列出两者，确认相差 1。",
    task: "计算位深度分别为 [8,12,16] 时可表示的不同样本编码数量",
  },
  ja: {
    name: "ビット深度",
    meaning: "サンプルに使うビット数が表現できる値の種類を決めます。",
    prompt: "{target} で 8、12、16 ビットの階調数と最大値を分けてください。",
    task: "ビット深度 [8,12,16] について表せるコードの種類数を返して",
  },
  es: {
    name: "Profundidad de bits",
    meaning: "Los bits por muestra determinan cuántos valores distintos puede representar.",
    prompt: "En {target} distingue niveles y código máximo a 8, 12 y 16 bits.",
    task: "Devuelve la cantidad de códigos posibles para profundidades de [8,12,16] bits",
  },
  ko: {
    name: "비트 깊이",
    meaning: "샘플당 비트 수에 따라 표현 가능한 값의 개수가 결정됩니다.",
    prompt: "{target}에서 8, 12, 16비트의 단계 수와 최대 코드를 구분해 주세요.",
    task: "비트 깊이 [8,12,16]별로 표현할 수 있는 샘플 코드 개수를 반환해 줘",
  },
  fr: {
    name: "Profondeur de bits",
    meaning: "Le nombre de bits par échantillon définit le nombre de valeurs représentables.",
    prompt: "En {target} distingue nombre de niveaux et code maximal sur 8, 12 et 16 bits.",
    task: "Donne le nombre de codes possibles pour les profondeurs [8,12,16] bits",
  },
  tags: "ADC DAC quantization PCM audio resolution C DSP",
  related: ['adc', 'dac', 'sampling-rate', 'oversampling'],
  demo: () => [8, 12, 16].map(bits => 2 ** bits),
  expected: [256, 4096, 65536],
} satisfies WordDefinition
