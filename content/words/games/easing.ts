import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 6,
  order: 41,
  en: {
    name: "Easing",
    meaning: "Remap time to change how quickly an animation accelerates or slows down.",
    prompt: "The {target} menu stops abruptly. Use quadratic ease-out for the last slide and check the start, midpoint and exact endpoint.",
    task: "Apply quadratic ease-out to a 100 px slide and return distances at progress [0,0.25,0.5,1]",
  },
  zh: {
    name: "缓动",
    meaning: "重新映射时间进度，控制动画的加速和减速节奏。",
    prompt: "{target} 菜单滑到终点停得太突然。改成二次缓出，核对起点、中点和终点的位置。",
    task: "滑动 100 像素，应用二次缓出，返回进度 [0,0.25,0.5,1] 时已滑动的距离",
  },
  ja: {
    name: "イージング",
    meaning: "時間の進み方を変換してアニメーションの加減速を調整します。",
    prompt: "{target} メニューを二次イーズアウトにして始点、中点、終点を確認してください。",
    task: "100 px のスライドを 2 次のイーズアウトにし、進捗 [0,0.25,0.5,1] の移動距離を返して",
  },
  es: {
    name: "Suavizado",
    meaning: "Transforma el progreso temporal para regular la aceleración y el frenado de una animación.",
    prompt: "En {target} suaviza el menú con salida cuadrática y prueba inicio, mitad y final.",
    task: "Aplica una desaceleración cuadrática de salida a un recorrido de 100 px y devuelve las distancias para [0,0.25,0.5,1]",
  },
  ko: {
    name: "이징",
    meaning: "시간 진행률을 변환해 애니메이션의 가속과 감속을 조절합니다.",
    prompt: "{target} 메뉴를 이차 감속으로 바꾸고 시작, 중간, 끝 위치를 확인해 주세요.",
    task: "100 px 이동에 이차 이즈아웃을 적용해 진행률 [0,0.25,0.5,1]에서 이동 거리를 반환해 줘",
  },
  fr: {
    name: "Courbe de vitesse",
    meaning: "On transforme la progression temporelle pour régler l’accélération et le ralentissement.",
    prompt: "En {target} ralentis le menu par une courbe quadratique et teste début, milieu et fin.",
    task: "Applique un ralentissement quadratique en sortie à un glissement de 100 px et renvoie les distances aux progressions [0,0.25,0.5,1]",
  },
  tags: "CSS JavaScript GSAP Unity Godot animation ease out game feel",
  related: ['lerp', 'tween', 'keyframe', 'bezier-curve'],
  demo: () => [0, 0.25, 0.5, 1].map(progress => 100 * (1 - (1 - progress) ** 2)),
  expected: [0, 43.75, 75, 100],
} satisfies WordDefinition
