import type { VideoDefinition } from '../../types'

export default {
  phase: 5,
  order: 44,
  name: ["End Frame","尾帧","終了フレーム","Fotograma final","마지막 프레임","Image finale"],
  meaning: [
    "Define the final composition and pose so the next shot has a clear starting point.",
    "指定最后的构图和动作，给下一段留下接点。",
    "最後の構図と姿勢を決め、次のカットにつなぎます。",
    "Fija pose y encuadre finales para enlazar el plano siguiente.",
    "다음 컷을 위해 마지막 자세와 구도를 정합니다.",
    "Fixe la pose et le cadre de fin pour le raccord.",
  ],
  cue: [
    "Finish with her looking to screen right in medium close-up. Hold the last pose for one second for the edit.",
    "结尾落在胸部以上近景，眼睛看向画面右侧。最后一秒保持姿势，留出剪辑余量。",
    "胸上で右を見る。最後の 1 秒は姿勢を保つ。",
    "Termina a la altura del pecho mirando a la derecha. Mantén la postura el último segundo.",
    "가슴 위로 잡고 오른쪽을 보며 마지막 1초간 자세를 유지한다.",
    "Termine au buste, regard à droite. Garde la pose la dernière seconde.",
  ],
  tags: "AI视频 尾帧 结束帧 首尾帧 final frame hold",
  related: ["aspect-ratio","long-take","first-frame"],
} satisfies VideoDefinition
