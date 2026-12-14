import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Frame Budget",
    meaning: "Time available to complete one frame at the target frame rate.",
    prompt: "Flag frames over the 60 FPS budget in {target}. Break down update, physics and draw time for each missed frame.",
    task: "60 FPS · [12,16,17,24] ms → over budget",
  },
  zh: {
    name: "单帧时间预算",
    meaning: "达到目标帧率时，每帧可以花费的时间。",
    prompt: "帮我在 {target} 里标出超过 60 FPS 时间预算的帧。对超时帧分别列逻辑、物理和绘制耗时。",
    task: "60 FPS · [12,16,17,24] ms → over budget",
  },
  ja: {
    name: "フレーム予算",
    meaning: "目標 FPS を守るための 1 フレームの時間です。",
    prompt: "{target} で 60 FPS の予算超過を検出し、更新、物理、描画別に示してください。",
    task: "60 FPS · [12,16,17,24] ms → over budget",
  },
  es: {
    name: "Presupuesto por fotograma",
    meaning: "Tiempo por imagen a los FPS previstos.",
    prompt: "Señala en {target} los excesos a 60 FPS y separa lógica, física y dibujo.",
    task: "60 FPS · [12,16,17,24] ms → over budget",
  },
  ko: {
    name: "프레임 시간 예산",
    meaning: "목표 FPS에 맞는 한 프레임의 시간 한도예요.",
    prompt: "{target}에서 60 FPS 제한 초과 프레임을 찾아 로직, 물리, 렌더링 시간을 나눠 주세요.",
    task: "60 FPS · [12,16,17,24] ms → over budget",
  },
  fr: {
    name: "Budget par image",
    meaning: "Durée disponible par image à la cadence cible.",
    prompt: "Signale en {target} les dépassements à 60 images/s et distingue logique, physique et rendu.",
    task: "60 FPS · [12,16,17,24] ms → over budget",
  },
  tags: "frame time fps milliseconds 帧预算",
  related: ['frame-rate', 'game-build', 'playtesting'],
  demo: () => {
    const budget = 1000/60
    return [12,16,17,24].filter(time => time>budget)
  },
  expected: [17,24],
} satisfies WordDefinition
