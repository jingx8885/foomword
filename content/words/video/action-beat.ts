import type { VideoDefinition } from '../../types'

export default {
  phase: 2,
  order: 14,
  name: ["Action Beat","动作节拍","動作の拍","Ritmo de acción","동작 박자","Temps de jeu"],
  meaning: [
    "Split a shot into timed actions with a readable pause.",
    "按时间拆开动作，让观众看清变化和停顿。",
    "時間ごとに動作を分け、間を作ります。",
    "Separa acciones en el tiempo para que se lean bien.",
    "시간별로 동작을 나누고 여백을 둡니다.",
    "Découpe le jeu en actions et pauses lisibles.",
  ],
  cue: [
    "0–2 s: wait. 2–4 s: look right. 4–6 s: let a smile appear. One action at a time.",
    "0–2 秒静候，2–4 秒看向右侧，4–6 秒才露出笑容。每次只做一个动作。",
    "0〜2 秒は待つ。2〜4 秒で右を見る。4〜6 秒で微笑む。動作を重ねない。",
    "0–2 s espera, 2–4 s mira a la derecha, 4–6 s sonríe. Una acción a la vez.",
    "0~2초 대기, 2~4초 오른쪽 보기, 4~6초 미소. 한 번에 한 동작씩.",
    "0–2 s : attendre. 2–4 s : regarder à droite. 4–6 s : sourire. Une action à la fois.",
  ],
  tags: "人物描写 动作分解 时间轴 beat timing",
  related: ["blink","gesture","eyeline"],
} satisfies VideoDefinition
