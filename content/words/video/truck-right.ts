import type { VideoDefinition } from '../../types'

export default {
  phase: 4,
  order: 36,
  name: ["Truck Right","向右横移","右への移動撮影","Travelling lateral derecho","오른쪽 트럭","Travelling latéral droit"],
  meaning: [
    "Slide the whole camera sideways without turning it. Near objects slide faster.",
    "相机整体向右平移，不转向，近景掠过速度比远景快。",
    "右に平行移動し、近景が速く流れます。",
    "Desliza la cámara a la derecha sin girarla.",
    "회전 없이 오른쪽으로 이동하면 가까운 물체가 빨리 흐릅니다.",
    "Décale la caméra vers la droite sans pivoter.",
  ],
  cue: [
    "Slide right past the stationary traveler. Keep the camera parallel to the tracks; the near pillar sweeps left faster than the skyline.",
    "她站在原地，摄影机沿站台向右平移。近处柱子向左掠过，远处天际线移动得更慢。",
    "彼女は静止。カメラを右へ滑らせ、柱を遠景より速く左に流す。",
    "Ella quieta. Viaja a la derecha; los pilares cercanos pasan más rápido que el fondo.",
    "인물은 고정하고 오른쪽으로 이동한다. 앞 기둥은 먼 배경보다 빨리 왼쪽으로 흐른다.",
    "Elle reste immobile. Glisse vers la droite, les piliers proches filent plus vite que le fond.",
  ],
  tags: "镜头语言 运镜 横移 横向移动 侧移 slider trucking",
  related: ["dolly-zoom","handheld","push-in"],
} satisfies VideoDefinition
