import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "CUDA Stream",
    meaning: "Operations in a stream execute in order. Independent streams may overlap.",
    prompt: "Split the {target} frame queue across two CUDA streams. Preserve upload, compute and download order for each frame and check whether the timeline shows overlap.",
    task: "H2D → kernel → D2H · S0 = [2, 5, 1] ms · S1 = [3, 3, 1] ms",
  },
  zh: {
    name: "CUDA 流",
    meaning: "同一个流内的操作依次执行，不同流的工作有机会重叠。",
    prompt: "把 {target} 帧队列拆到两条 CUDA 流上。每帧仍然先上传、再计算、最后回传，帮我从时间线确认两条流有没有重叠。",
    task: "H2D → kernel → D2H · S0 = [2, 5, 1] ms · S1 = [3, 3, 1] ms",
  },
  ja: {
    name: "CUDA ストリーム",
    meaning: "同じストリームでは順に実行し、別のストリームとは重なる場合があります。",
    prompt: "{target} のフレームを 2 ストリームに分け、各転送と計算の順を保ち、時間軸で重なりを確認してください。",
    task: "H2D → kernel → D2H · S0 = [2, 5, 1] ms · S1 = [3, 3, 1] ms",
  },
  es: {
    name: "Flujo CUDA",
    meaning: "Las operaciones de un flujo van en orden. Flujos distintos pueden solaparse.",
    prompt: "Reparte los fotogramas en {target} entre dos flujos. Respeta copia, cálculo y retorno, y comprueba el solapamiento en la traza.",
    task: "H2D → kernel → D2H · S0 = [2, 5, 1] ms · S1 = [3, 3, 1] ms",
  },
  ko: {
    name: "CUDA 스트림",
    meaning: "같은 스트림의 작업은 순서대로 실행되며 다른 스트림과 겹칠 수 있어요.",
    prompt: "{target} 프레임을 두 스트림에 나누고 전송, 계산, 반환 순서를 지켜 타임라인에서 중첩을 확인해 주세요.",
    task: "H2D → kernel → D2H · S0 = [2, 5, 1] ms · S1 = [3, 3, 1] ms",
  },
  fr: {
    name: "Flux CUDA",
    meaning: "Les opérations d’un flux sont ordonnées. Des flux distincts peuvent se chevaucher.",
    prompt: "Répartis les images en {target} entre deux flux. Garde l’ordre envoi, calcul, retour et vérifie le chevauchement sur la trace.",
    task: "H2D → kernel → D2H · S0 = [2, 5, 1] ms · S1 = [3, 3, 1] ms",
  },
  tags: "cuda c++ nvidia gpu concurrency async queue cudaStreamCreate 异步 流",
  related: ['cuda-event', 'synchronization', 'race-check'],
  demo: () => {
    const queues = [[2, 5, 1], [3, 3, 1]]
    return queues.map(queue => queue.reduce((time, duration) => time + duration, 0))
  },
  expected: [8,7],
} satisfies WordDefinition
