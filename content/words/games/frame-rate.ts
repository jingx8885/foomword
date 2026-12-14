import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Frame Rate",
    meaning: "Number of frames displayed per second.",
    prompt: "Our {target} FPS counter jumps wildly. Count frames in a rolling three-second window and exclude time when the game is paused.",
    task: "180 frames / 3 s → FPS",
  },
  zh: {
    name: "帧率",
    meaning: "每秒显示的画面帧数。",
    prompt: "{target} 帧率计数器跳动太大。用过去三秒的实际帧数计算平均 FPS，暂停时间不计入。",
    task: "180 frames / 3 s → FPS",
  },
  ja: {
    name: "フレームレート",
    meaning: "1 秒当たりの表示枚数です。",
    prompt: "{target} で停止時間を除く直近 3 秒の平均 FPS を出してください。",
    task: "180 frames / 3 s → FPS",
  },
  es: {
    name: "Tasa de fotogramas",
    meaning: "Fotogramas mostrados por segundo.",
    prompt: "Calcula FPS en {target} sobre tres segundos móviles sin pausas.",
    task: "180 frames / 3 s → FPS",
  },
  ko: {
    name: "프레임 속도",
    meaning: "초당 표시되는 화면 수예요.",
    prompt: "{target}로 일시 정지를 빼고 최근 3초 평균 FPS를 구해 주세요.",
    task: "180 frames / 3 s → FPS",
  },
  fr: {
    name: "Fréquence d’images",
    meaning: "Nombre d’images affichées par seconde.",
    prompt: "Calcule en {target} les FPS sur trois secondes glissantes hors pause.",
    task: "180 frames / 3 s → FPS",
  },
  tags: "fps performance 帧率",
  related: ['frame-budget', 'game-build', 'playtesting'],
  demo: () => {
    const frames = 180
    return frames/3
  },
  expected: 60,
} satisfies WordDefinition
