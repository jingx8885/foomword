import type { VideoDefinition } from '../../types'

export default {
  phase: 4,
  order: 34,
  name: ["Locked-Off Shot","固定镜头","固定ショット","Plano fijo","고정 숏","Plan fixe"],
  meaning: [
    "Lock the framing so all motion happens inside the shot.",
    "锁定机位和画框，把变化留给画内的人和物。",
    "構図を固定し画面内だけを動かします。",
    "Bloquea el encuadre y deja el movimiento dentro de la escena.",
    "구도를 고정하고 화면 안에서만 움직입니다.",
    "Verrouille le cadre et laisse bouger la scène.",
  ],
  cue: [
    "Fix the camera to a tripod. Keep every pillar still in the frame; only rain and her scarf move.",
    "固定机位，立柱在画面里纹丝不动。只有雨丝和她围巾的末端在动。",
    "三脚固定。柱は動かず、雨とマフラーだけが動く。",
    "Trípode fijo. Pilares quietos; solo se mueven la lluvia y la bufanda.",
    "삼각대 고정. 기둥은 멈춰 있고 비와 목도리만 움직인다.",
    "Trépied fixe. Piliers immobiles, seules la pluie et l’écharpe bougent.",
  ],
  tags: "镜头语言 运镜 固定镜头 静止机位 static shot tripod",
  related: ["handheld","orbit-shot","truck-right"],
} satisfies VideoDefinition
