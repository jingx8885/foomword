import type { VideoDefinition } from '../../types'

export default {
  phase: 5,
  order: 43,
  name: ["Long Take","长镜头","長回し","Plano secuencia","롱 테이크","Plan-séquence"],
  meaning: [
    "Sustain uninterrupted action rather than cutting between viewpoints. It is about duration, not distance.",
    "持续拍摄一段完整动作，不用剪切换视点。这里的「长」指时间，不是距离。",
    "距離でなく時間の長さ。途中で切らずに演技を見せます。",
    "Mantén la acción sin cortes. Importa la duración y no la distancia.",
    "거리가 아닌 시간입니다. 컷 없이 동작을 이어갑니다.",
    "Prolonge l’action sans coupe. Il s’agit de durée, pas de distance.",
  ],
  cue: [
    "One continuous shot. Follow her glance and smile in real time without cutting or changing location.",
    "一镜到底，实时看她转移视线再露出笑容，全程不切镜，不换场景。",
    "視線の移動から微笑みまで場所を変えず一続きで撮る。",
    "Una toma continua del cambio de mirada a la sonrisa, sin cortes ni cambio de lugar.",
    "시선이 옮겨지고 미소가 나타날 때까지 장소나 컷 변경 없이 이어간다.",
    "Un seul plan du regard au sourire, sans coupe ni changement de lieu.",
  ],
  tags: "镜头语言 一镜到底 长镜头 连续镜头 one take continuous",
  related: ["end-frame","color-grading","aspect-ratio"],
} satisfies VideoDefinition
