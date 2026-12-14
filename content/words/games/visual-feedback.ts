import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Visual Feedback",
    meaning: "A visible response makes an action’s result clear.",
    prompt: "Players miss successful pickups in {target}. Flash the inventory slot for 160 ms, fade back to normal and avoid changing layout.",
    task: "highlight · fade 1 → 0 in 160 ms · t = [0,80,160,240]",
  },
  zh: {
    name: "视觉反馈",
    meaning: "用可见变化让玩家知道操作是否生效。",
    prompt: "{target} 游戏里捡到物品不明显。对应背包格亮一下，160 毫秒内淡回原色，布局不要跟着抖动。",
    task: "highlight · fade 1 → 0 in 160 ms · t = [0,80,160,240]",
  },
  ja: {
    name: "視覚フィードバック",
    meaning: "操作結果を見た目で知らせます。",
    prompt: "{target} で取得枠を光らせ、配置を変えず 160 ms で戻してください。",
    task: "highlight · fade 1 → 0 in 160 ms · t = [0,80,160,240]",
  },
  es: {
    name: "Respuesta visual",
    meaning: "Cambio visible que confirma una acción.",
    prompt: "Ilumina la casilla en {target} y vuelve al color normal en 160 ms sin moverla.",
    task: "highlight · fade 1 → 0 in 160 ms · t = [0,80,160,240]",
  },
  ko: {
    name: "시각 피드백",
    meaning: "행동 결과를 눈으로 보여 줘요.",
    prompt: "{target}에서 획득 칸을 밝히고 위치 이동 없이 160ms에 원색으로 돌려 주세요.",
    task: "highlight · fade 1 → 0 in 160 ms · t = [0,80,160,240]",
  },
  fr: {
    name: "Retour visuel",
    meaning: "Réaction visible confirmant une action.",
    prompt: "Illumine la case en {target} puis rétablis sa couleur en 160 ms sans déplacement.",
    task: "highlight · fade 1 → 0 in 160 ms · t = [0,80,160,240]",
  },
  tags: "ui highlight effects 视觉反馈",
  related: ['particle-system', 'sound-effect', 'screen-shake'],
  demo: () => {
    return [0,80,160,240].map(time => Math.max(0,1-time/160))
  },
  expected: [1,0.5,0,0],
} satisfies WordDefinition
