import type { VideoDefinition } from '../../types'

export default {
  phase: 4,
  order: 32,
  name: ["Tracking Shot","跟拍","追従撮影","Travelling de seguimiento","트래킹 숏","Travelling d’accompagnement"],
  meaning: [
    "Travel with the moving subject so she stays framed while the set passes by.",
    "摄影机跟着主体一起移动，人物在画面里的位置相对稳定。",
    "動く人物に合わせてカメラも移動します。",
    "Desplaza la cámara con el sujeto para mantener el encuadre.",
    "인물을 따라 이동하며 구도를 유지합니다.",
    "Suis le sujet en mouvement pour maintenir le cadrage.",
  ],
  cue: [
    "Track alongside her walk toward screen right. Match her speed and hold her size while pillars slide left.",
    "她向画面右侧走，摄影机与她等速侧跟。人物大小不变，站台立柱向左掠过。",
    "右へ歩く彼女と同速で横から追う。人物の大きさは一定、柱は左に流れる。",
    "Acompaña su marcha a la derecha a igual velocidad. Mantén su tamaño y deja pasar los pilares a la izquierda.",
    "오른쪽으로 걷는 인물을 옆에서 같은 속도로 따라간다. 기둥은 왼쪽으로 흐른다.",
    "Accompagne sa marche vers la droite à la même vitesse. Taille constante, piliers vers la gauche.",
  ],
  tags: "镜头语言 运镜 跟镜头 跟拍 跟随 lateral tracking",
  related: ["orbit-shot","tilt","locked-off"],
} satisfies VideoDefinition
