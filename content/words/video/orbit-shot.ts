import type { VideoDefinition } from '../../types'

export default {
  phase: 4,
  order: 33,
  name: ["Orbit Shot","环绕镜头","回り込み","Plano orbital","오비트 숏","Travelling circulaire"],
  meaning: [
    "Move in an arc around a subject, keeping the distance nearly constant.",
    "围着主体走弧线，人与镜头的距离基本不变。",
    "被写体との距離を保ちながら弧を描きます。",
    "Recorre un arco manteniendo casi constante la distancia.",
    "피사체와 거리를 유지하며 원호를 그립니다.",
    "Décris un arc à distance constante du sujet.",
  ],
  cue: [
    "Arc gently around her from a slight left angle to a slight right angle. Keep her centered as the pillars pass behind her.",
    "镜头从她左前方绕到右前方，人物始终居中、大小不变，让立柱从身后移过。",
    "左斜め前から右斜め前へ回り、彼女を中央に保ち柱を背後に流す。",
    "Rodea de izquierda a derecha por delante. Ella queda centrada mientras pasan los pilares detrás.",
    "왼쪽 앞에서 오른쪽 앞으로 돌며 인물을 중앙에 두고 배경 기둥을 이동시킨다.",
    "Passe de trois quarts gauche à trois quarts droit. Garde-la centrée, les piliers défilent derrière.",
  ],
  tags: "镜头语言 运镜 环绕镜头 环绕拍摄 弧形 arc shot",
  related: ["locked-off","tracking-shot","handheld"],
} satisfies VideoDefinition
