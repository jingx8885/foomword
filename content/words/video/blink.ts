import type { VideoDefinition } from '../../types'

export default {
  phase: 2,
  order: 15,
  name: ["Blink","眨眼","瞬き","Parpadeo","눈 깜박임","Clignement"],
  meaning: [
    "A brief eyelid closure breaks a frozen stare.",
    "短促闭眼再睁开，打破僵硬的凝视。",
    "短く目を閉じて凝視を和らげます。",
    "Un cierre breve evita una mirada rígida.",
    "짧게 눈을 감았다 떠서 굳은 응시를 풉니다.",
    "Fermer brièvement les yeux brise un regard figé.",
  ],
  cue: [
    "In close-up she blinks once near the third second, then holds the same gaze.",
    "特写，第 3 秒左右自然眨一次眼，睁开后视线仍落在原处。",
    "アップで 3 秒頃に一度だけ瞬きし、視線を戻す。",
    "En primer plano parpadea una vez hacia el segundo tres y mantiene la mirada.",
    "클로즈업에서 3초쯤 한 번 깜박이고 같은 곳을 본다.",
    "En gros plan, elle cligne une fois vers la troisième seconde et garde le même regard.",
  ],
  tags: "人物描写 眨眼 眼睛 eyelids",
  related: ["eyeline","action-beat","microexpression"],
} satisfies VideoDefinition
