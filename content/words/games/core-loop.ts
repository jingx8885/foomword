import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Core Loop",
    meaning: "The repeated cycle of player action, reward and progression.",
    prompt: "Prototype a collect, upgrade and retry loop in {target}. Make the first upgrade cost five coins and carry the change into the next round.",
    task: "level 1 · rewards [2,3,2] · upgrade = 5 coins",
  },
  zh: {
    name: "核心玩法循环",
    meaning: "玩家反复进行的行动、获得反馈或奖励、推动进展的过程。",
    prompt: "用 {target} 做个收集、升级、再挑战的最小玩法。第一档升级花 5 个金币，剩余金币带到下一轮，先测一轮多久能升级。",
    task: "level 1 · rewards [2,3,2] · upgrade = 5 coins",
  },
  ja: {
    name: "コアループ",
    meaning: "行動、報酬、成長を繰り返す流れです。",
    prompt: "{target} で収集と強化を繰り返し、最初の強化に 5 枚使い残りを持ち越してください。",
    task: "level 1 · rewards [2,3,2] · upgrade = 5 coins",
  },
  es: {
    name: "Bucle principal de juego",
    meaning: "Ciclo de acción, recompensa y progreso.",
    prompt: "Prototipa en {target} recoger, mejorar y repetir. Cobra cinco monedas y conserva el cambio.",
    task: "level 1 · rewards [2,3,2] · upgrade = 5 coins",
  },
  ko: {
    name: "핵심 플레이 루프",
    meaning: "행동과 보상, 성장을 반복하는 흐름이에요.",
    prompt: "{target}로 수집과 강화를 반복하고 첫 강화에 동전 5개를 써서 잔액을 넘겨 주세요.",
    task: "level 1 · rewards [2,3,2] · upgrade = 5 coins",
  },
  fr: {
    name: "Boucle de jeu",
    meaning: "Cycle d’action, de récompense et de progression.",
    prompt: "Prototype en {target} collecte, amélioration et reprise. Déduis cinq pièces et garde le reste.",
    task: "level 1 · rewards [2,3,2] · upgrade = 5 coins",
  },
  tags: "gameplay reward game design 核心玩法",
  related: ['game-loop', 'win-condition', 'state-machine'],
  demo: () => {
    let coins = 0
    let level = 1
    for (const reward of [2,3,2]) {
      coins += reward
      if (coins >= 5) { level++; coins -= 5 }
    }
    return {level,coins}
  },
  expected: {level:2,coins:2},
} satisfies WordDefinition
