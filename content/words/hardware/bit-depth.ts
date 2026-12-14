import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 3,
  order: 39,
  en: {
    name: "Bit Depth",
    meaning: "The number of bits per sample determines how many different values a sample can represent.",
    task: "Return the number of distinct sample codes for bit depths [8,12,16]",
  },
  zh: {
    name: "位深度",
    meaning: "每个样本使用的位数，决定了样本能表示多少个不同的值。",
    task: "计算位深度分别为 [8,12,16] 时可表示的不同样本编码数量",
  },
  ja: {
    name: "ビット深度",
    meaning: "サンプルに使うビット数が表現できる値の種類を決めます。",
    task: "ビット深度 [8,12,16] について表せるコードの種類数を返して",
  },
  es: {
    name: "Profundidad de bits",
    meaning: "Los bits por muestra determinan cuántos valores distintos puede representar.",
    task: "Devuelve la cantidad de códigos posibles para profundidades de [8,12,16] bits",
  },
  ko: {
    name: "비트 깊이",
    meaning: "샘플당 비트 수에 따라 표현 가능한 값의 개수가 결정됩니다.",
    task: "비트 깊이 [8,12,16]별로 표현할 수 있는 샘플 코드 개수를 반환해 줘",
  },
  fr: {
    name: "Profondeur de bits",
    meaning: "Le nombre de bits par échantillon définit le nombre de valeurs représentables.",
    task: "Donne le nombre de codes possibles pour les profondeurs [8,12,16] bits",
  },
  tags: "ADC DAC quantization PCM audio resolution C DSP",
  related: ['adc', 'dac', 'sampling-rate', 'oversampling'],
  demo: () => [8, 12, 16].map(bits => 2 ** bits),
  expected: [256, 4096, 65536],
} satisfies WordDefinition
