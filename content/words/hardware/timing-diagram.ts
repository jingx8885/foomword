import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Timing Diagram",
    meaning: "Shows how signal levels change relative to a shared time axis.",
    prompt: "Turn sampled clock and data lines into a timing diagram in {target}. Align timestamps, mark transitions and label the sampling instants.",
    task: "logic [0,1,1,0,1] · Δt = 5 µs · edge times",
  },
  zh: {
    name: "时序图",
    meaning: "在共同时间轴上展示信号电平及变化顺序。",
    prompt: "用 {target} 把采集的时钟线和数据线画成时序图。按时间戳对齐，标出跳变边沿和读取数据的时刻。",
    task: "logic [0,1,1,0,1] · Δt = 5 µs · edge times",
  },
  ja: {
    name: "タイミング図",
    meaning: "共通の時間軸で信号変化を示します。",
    prompt: "{target} でクロックとデータを時刻で揃え、変化点と読取時点を示してください。",
    task: "logic [0,1,1,0,1] · Δt = 5 µs · edge times",
  },
  es: {
    name: "Diagrama temporal",
    meaning: "Muestra cambios de señal en un tiempo común.",
    prompt: "Alinea reloj y datos en {target} y marca flancos y muestreo en el diagrama.",
    task: "logic [0,1,1,0,1] · Δt = 5 µs · edge times",
  },
  ko: {
    name: "타이밍 다이어그램",
    meaning: "시간축에 신호 변화를 나타내요.",
    prompt: "{target}로 클록과 데이터를 정렬하고 에지와 샘플링 시각을 표시해 주세요.",
    task: "logic [0,1,1,0,1] · Δt = 5 µs · edge times",
  },
  fr: {
    name: "Chronogramme",
    meaning: "Place les variations de signaux sur un axe commun.",
    prompt: "Aligne horloge et données en {target} et marque les fronts et instants d’échantillonnage.",
    task: "logic [0,1,1,0,1] · Δt = 5 µs · edge times",
  },
  tags: "edges wave logic 时序图",
  related: ['clock-frequency', 'response-time', 'critical-path'],
  demo: () => {
    const levels = [0,1,1,0,1]
    return levels.flatMap((level,index) => index && levels[index-1]!==level ? [index*5] : [])
  },
  expected: [5,15,20],
} satisfies WordDefinition
