import type { VideoDefinition } from '../../types'

export default {
  phase: 2,
  order: 11,
  name: ["Blocking","人物走位","立ち位置と動線","Puesta en escena","동선","Placement et déplacements"],
  meaning: [
    "Plan the actor’s path and stopping marks relative to the set.",
    "用场景里的标志物限定演员的起点、路径和停点。",
    "セットを目印に移動経路と停止位置を決めます。",
    "Marca el recorrido y las paradas con elementos del decorado.",
    "공간의 사물로 이동 경로와 멈출 위치를 정합니다.",
    "Repère le trajet de l’actrice par rapport au décor.",
  ],
  cue: [
    "Locked wide shot. She takes two steps from the left pillar toward center and stops exactly beneath the lamp.",
    "固定远景。她从左侧立柱旁朝中央走两步，正好停在灯下。",
    "固定の引き。左の柱から中央へ二歩進み、照明の真下で止まる。",
    "Plano general fijo. Da dos pasos desde la columna izquierda y para bajo la lámpara central.",
    "넓은 고정 화면. 왼쪽 기둥에서 중앙으로 두 걸음 걸어 등 바로 아래 멈춘다.",
    "Plan large fixe. Depuis le pilier gauche, elle fait deux pas et s’arrête sous la lampe centrale.",
  ],
  tags: "人物描写 场面调度 人物走位 staging",
  related: ["facial-expression","head-turn","gesture"],
} satisfies VideoDefinition
