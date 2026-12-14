import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Playtesting",
    meaning: "Observe real players to see where a game succeeds or confuses them.",
    prompt: "Analyze anonymized {target} tutorial sessions. Count first-time players who stop at the jump and compare completion before and after the hint.",
    task: "traces [start→jump→finish, start→jump, start→jump] · last = jump",
  },
  zh: {
    name: "试玩测试",
    meaning: "观察真实玩家游玩，找出难点和容易误解的地方。",
    prompt: "用 {target} 分析匿名新手试玩记录。统计多少人卡在第一次跳跃，再比较加提示前后的通关率。",
    task: "traces [start→jump→finish, start→jump, start→jump] · last = jump",
  },
  ja: {
    name: "プレイテスト",
    meaning: "実際のプレイヤーの行動から課題を探します。",
    prompt: "{target} で初ジャンプで止まる人数とヒント前後の完了率を比べてください。",
    task: "traces [start→jump→finish, start→jump, start→jump] · last = jump",
  },
  es: {
    name: "Pruebas de juego",
    meaning: "Observación de jugadores para detectar dificultades.",
    prompt: "Analiza en {target} abandonos en el primer salto y compara la finalización antes y después de la pista.",
    task: "traces [start→jump→finish, start→jump, start→jump] · last = jump",
  },
  ko: {
    name: "플레이 테스트",
    meaning: "실제 플레이를 관찰해 어려움을 찾아요.",
    prompt: "{target}로 첫 점프에서 멈춘 수와 힌트 전후 완료율을 구해 주세요.",
    task: "traces [start→jump→finish, start→jump, start→jump] · last = jump",
  },
  fr: {
    name: "Test de jeu",
    meaning: "Observation de joueurs pour repérer les difficultés.",
    prompt: "En {target} compte les abandons au premier saut et compare les réussites avant et après l’indice.",
    task: "traces [start→jump→finish, start→jump, start→jump] · last = jump",
  },
  tags: "player feedback user test 试玩",
  related: ['frame-rate', 'frame-budget', 'game-build'],
  demo: () => {
    const sessions = [['start','jump','finish'],['start','jump'],['start','jump']]
    return sessions.filter(events => events.at(-1)==='jump').length
  },
  expected: 2,
} satisfies WordDefinition
