import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Sound Effect",
    meaning: "Short audio cue tied to a game event.",
    prompt: "Coins picked up together are too loud in {target}. Limit the pickup sound to once every 80 ms without dropping any coin events.",
    task: "pickup events [0,15,90,100] ms · cooldown 80 ms",
  },
  zh: {
    name: "音效",
    meaning: "跟随游戏事件播放的短声音提示。",
    prompt: "{target} 游戏连捡金币时声音叠得太响。相同音效 80 毫秒内只播一次，金币数量仍然逐个累加。",
    task: "pickup events [0,15,90,100] ms · cooldown 80 ms",
  },
  ja: {
    name: "効果音",
    meaning: "イベントに合わせて鳴る短い音です。",
    prompt: "{target} でコイン数を維持しつつ効果音を 80 ms に一度にしてください。",
    task: "pickup events [0,15,90,100] ms · cooldown 80 ms",
  },
  es: {
    name: "Efecto de sonido",
    meaning: "Sonido breve vinculado a un evento.",
    prompt: "En {target} limita el sonido a una vez por 80 ms sin perder monedas.",
    task: "pickup events [0,15,90,100] ms · cooldown 80 ms",
  },
  ko: {
    name: "효과음",
    meaning: "게임 이벤트에 따른 짧은 소리예요.",
    prompt: "{target}에서 동전은 모두 세고 효과음은 80ms마다 한 번만 재생해 주세요.",
    task: "pickup events [0,15,90,100] ms · cooldown 80 ms",
  },
  fr: {
    name: "Effet sonore",
    meaning: "Son bref associé à un événement.",
    prompt: "En {target} limite le son à une fois par 80 ms sans perdre de pièces.",
    task: "pickup events [0,15,90,100] ms · cooldown 80 ms",
  },
  tags: "sfx audio cooldown 音效",
  related: ['visual-feedback', 'particle-system', 'screen-shake'],
  demo: () => {
    let last = -Infinity
    return [0,15,90,100].filter(time => {
      if (time-last < 80) return false
      last = time
      return true
    })
  },
  expected: [0,90],
} satisfies WordDefinition
