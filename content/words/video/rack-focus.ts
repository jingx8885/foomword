import type { VideoDefinition } from '../../types'

export default {
  phase: 5,
  order: 39,
  name: ["Rack Focus","拉焦","ピント送り","Cambio de foco","랙 포커스","Bascule de point"],
  meaning: [
    "Shift focus between two distances without moving the framing.",
    "不改变取景，只把清晰的位置从一个距离转到另一个。",
    "構図は固定し、異なる距離へピントを送ります。",
    "Traslada el foco entre distancias sin reencuadrar.",
    "구도는 그대로 두고 초점 거리면을 옮깁니다.",
    "Déplace la netteté entre deux plans sans recadrer.",
  ],
  cue: [
    "Start on a sharp station lamp behind her. Pull focus to her eyes by second four; keep the camera still.",
    "先让她身后的站台灯清晰，逐渐把焦点移到她的双眼，第 4 秒对实。机位不动。",
    "後方の灯りから 4 秒目までに彼女の目にピントを移す。カメラ固定。",
    "Empieza con la lámpara del fondo nítida. Lleva el foco a sus ojos en cuatro segundos sin mover la cámara.",
    "배경 등에서 눈으로 4초까지 초점을 이동한다. 카메라는 고정한다.",
    "Pars de la lampe nette au fond. Fais le point sur ses yeux en quatre secondes, caméra fixe.",
  ],
  tags: "镜头语言 转焦 移焦 焦点变化 焦点转移 focus pull",
  related: ["rim-light","shallow-depth-of-field","soft-light"],
} satisfies VideoDefinition
