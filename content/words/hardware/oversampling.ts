import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 6,
  order: 45,
  en: {
    name: "Oversampling",
    meaning: "Take more samples than the signal bandwidth requires to allow extra filtering before reducing the rate.",
    prompt: "Reduce noise in the {target} sensor stream by averaging four readings per output. Report the new output rate and keep incomplete groups for the next chunk.",
    task: "Average consecutive non-overlapping groups of four oversampled readings from [9,11,10,10,20,22,19,19]",
  },
  zh: {
    name: "过采样",
    meaning: "以高于信号带宽所需的速率采样，给降采样前的额外滤波留出空间。",
    prompt: "{target} 传感器每四次读数取一次均值降噪。算出新的输出频率，不满四条先留到下一批。",
    task: "对过采样读数 [9,11,10,10,20,22,19,19] 依次每四个一组求均值，组间不重叠",
  },
  ja: {
    name: "オーバーサンプリング",
    meaning: "信号の帯域に必要な周波数より高い周波数で測定し、間引く前にフィルターを掛けられます。",
    prompt: "{target} で 4 標本ずつ平均し出力周波数を示し余りを繰り越してください。",
    task: "オーバーサンプリングした [9,11,10,10,20,22,19,19] を重複しない連続 4 個ずつに分けて平均を返して",
  },
  es: {
    name: "Sobremuestreo",
    meaning: "Muestrear por encima de lo exigido por el ancho de banda permite filtrar antes de reducir la frecuencia.",
    prompt: "Promedia de cuatro en cuatro en {target}, indica la nueva frecuencia y guarda sobrantes.",
    task: "Promedia [9,11,10,10,20,22,19,19] en grupos consecutivos de cuatro lecturas sin solapamiento",
  },
  ko: {
    name: "오버샘플링",
    meaning: "신호 대역폭에 필요한 것보다 자주 샘플링해 샘플링 속도를 낮추기 전에 추가 필터링할 수 있습니다.",
    prompt: "{target}에서 네 번씩 평균 내고 새 출력 주파수와 나머지를 처리해 주세요.",
    task: "오버샘플링한 [9,11,10,10,20,22,19,19]를 연속 네 개씩 겹치지 않게 묶어 평균을 구해 줘",
  },
  fr: {
    name: "Suréchantillonnage",
    meaning: "Échantillonner au-delà des besoins de la bande passante permet de filtrer avant de réduire la fréquence.",
    prompt: "En {target} moyenne par quatre, indique la fréquence de sortie et conserve le reliquat.",
    task: "Calcule les moyennes des mesures [9,11,10,10,20,22,19,19] par groupes successifs de quatre sans chevauchement",
  },
  tags: "ADC sensor DSP sampling decimation audio filter C",
  related: ['adc', 'dac', 'sampling-rate', 'bit-depth'],
  demo: () => {
    const readings = [9, 11, 10, 10, 20, 22, 19, 19]
    const result = []
    for (let start = 0; start < readings.length; start += 4) {
      const group = readings.slice(start, start + 4)
      result.push(group.reduce((sum, value) => sum + value, 0) / group.length)
    }
    return result
  },
  expected: [10, 20],
} satisfies WordDefinition
