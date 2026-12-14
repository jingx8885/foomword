import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 4,
  order: 34,
  en: {
    name: "Low-Pass Filter",
    meaning: "Keep slower changes while reducing fast fluctuations in a signal.",
    task: "Start at 0. For samples [8,8,0], average each new sample with the previous output. Return all outputs",
  },
  zh: {
    name: "低通滤波器",
    meaning: "保留信号中变化较慢的部分，同时减弱快速波动。",
    task: "初值为 0，依次取 [8,8,0]，每次求新采样与上次输出的均值，返回全部输出",
  },
  ja: {
    name: "ローパスフィルター",
    meaning: "ゆっくりした変化を残して急な信号の揺れを抑えます。",
    task: "初期値 0 から [8,8,0] を順に読み、毎回新しい値と前回の出力を平均して全出力を返して",
  },
  es: {
    name: "Filtro paso bajo",
    meaning: "Conserva cambios lentos y atenúa fluctuaciones rápidas de la señal.",
    task: "Desde 0 promedia cada muestra de [8,8,0] con la salida anterior. Devuelve todas las salidas",
  },
  ko: {
    name: "저역 통과 필터",
    meaning: "느린 변화는 유지하고 빠른 신호 변동을 줄입니다.",
    task: "0에서 시작해 [8,8,0]의 각 새 샘플과 이전 출력의 평균을 구하고 모든 출력을 반환해 줘",
  },
  fr: {
    name: "Filtre passe-bas",
    meaning: "Il conserve les variations lentes et atténue les fluctuations rapides du signal.",
    task: "Depuis 0, fais la moyenne de chaque échantillon de [8,8,0] avec la sortie précédente. Renvoie toutes les sorties",
  },
  tags: "LPF DSP smoothing sensor Arduino C Python filtering",
  related: ['rc-time-constant', 'fir-filter'],
  demo: () => {
    let output = 0
    return [8, 8, 0].map(sample => {
      output = (output + sample) / 2
      return output
    })
  },
  expected: [4, 6, 3],
} satisfies WordDefinition
