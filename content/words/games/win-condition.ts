import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Win Condition",
    meaning: "The game state that counts as winning.",
    prompt: "The {target} level ends on the last pickup. Require three stars and reaching the exit, and trigger the victory screen only once.",
    task: "(stars, exit) = [(2,1),(3,0),(3,1)] · stars ≥ 3 AND exit",
  },
  zh: {
    name: "胜利条件",
    meaning: "明确玩家达到什么状态才算赢。",
    prompt: "{target} 关卡捡完星星就直接结算了。改成至少三颗星且到达出口才通关，停在出口也只弹一次结算。",
    task: "(stars, exit) = [(2,1),(3,0),(3,1)] · stars ≥ 3 AND exit",
  },
  ja: {
    name: "勝利条件",
    meaning: "クリアと判定する状態です。",
    prompt: "{target} で星 3 個と出口到達を必須にし、クリア表示を一度にしてください。",
    task: "(stars, exit) = [(2,1),(3,0),(3,1)] · stars ≥ 3 AND exit",
  },
  es: {
    name: "Condición de victoria",
    meaning: "Estado que da por ganada la partida.",
    prompt: "En {target} exige tres estrellas y llegar a la salida. Muestra la victoria una sola vez.",
    task: "(stars, exit) = [(2,1),(3,0),(3,1)] · stars ≥ 3 AND exit",
  },
  ko: {
    name: "승리 조건",
    meaning: "승리로 인정하는 게임 상태예요.",
    prompt: "{target}에서 별 3개와 출구 도착을 모두 요구하고 결과 화면은 한 번만 띄워 주세요.",
    task: "(stars, exit) = [(2,1),(3,0),(3,1)] · stars ≥ 3 AND exit",
  },
  fr: {
    name: "Condition de victoire",
    meaning: "État qui valide la réussite.",
    prompt: "En {target} exige trois étoiles et la sortie. Affiche la victoire une seule fois.",
    task: "(stars, exit) = [(2,1),(3,0),(3,1)] · stars ≥ 3 AND exit",
  },
  tags: "victory objective goal 胜利条件",
  related: ['core-loop', 'game-loop', 'state-machine'],
  demo: () => {
    return [[2,1],[3,0],[3,1]].map(([stars,exit]) => stars >= 3 && exit === 1)
  },
  expected: [false,false,true],
} satisfies WordDefinition
