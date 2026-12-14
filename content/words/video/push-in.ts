import type { VideoDefinition } from '../../types'

export default {
  phase: 4,
  order: 27,
  name: ["Push-In","推镜头","ドリーイン","Travelling de acercamiento","돌리 인","Travelling avant"],
  meaning: [
    "Move the camera toward the subject. Near objects grow faster than distant ones.",
    "相机真的向前移动。近处物体比远景放大得更快。",
    "カメラが前進し、近い物ほど速く大きくなります。",
    "La cámara avanza; lo cercano crece más rápido que el fondo.",
    "카메라가 전진해 가까운 물체가 더 빠르게 커집니다.",
    "La caméra avance, le premier plan grossit plus vite que le fond.",
  ],
  cue: [
    "Dolly slowly from waist-up to a close-up. Keep focal length fixed; let the near pillar slip out faster than the distant lights.",
    "从腰部中景缓慢推到面部特写，焦距不变。近处立柱先滑出画面，远处灯光变化较小。",
    "焦点距離を固定し腰上から顔へゆっくり前進。手前の柱が遠い灯りより先に外れる。",
    "Avanza desde la cintura al rostro sin cambiar la focal. El pilar cercano sale antes que las luces lejanas.",
    "초점 거리를 고정하고 허리에서 얼굴까지 천천히 전진한다. 앞 기둥이 먼 불빛보다 먼저 빠진다.",
    "Avance lentement de la taille au visage à focale fixe. Le pilier proche sort avant les lumières lointaines.",
  ],
  tags: "镜头语言 运镜 推镜头 缓推 推轨 dolly in forward 移动镜头",
  related: ["pull-back","dolly-zoom","zoom-in"],
} satisfies VideoDefinition
