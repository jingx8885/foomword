import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 8,
  order: 25,
  en: {
    name: "Tween",
    meaning: "Automatically fill in motion between two values using a duration and an easing curve.",
    prompt: "Animate the {target} drawer from 0 to 100 over 400 ms with quadratic ease-in. Clamp the final value if the last frame arrives late.",
    task: "Animate from 0 to 100 over 400 ms with quadratic ease-in and return positions at [0,200,400] ms",
  },
  zh: {
    name: "补间动画",
    meaning: "指定起止值、时长和缓动曲线，自动计算中间动画。",
    prompt: "{target} 抽屉用 400 毫秒从 0 移到 100，二次缓入，最后一帧来晚也要准确停在终点。",
    task: "在 400 毫秒内用二次缓入从 0 移到 100，返回 [0,200,400] 毫秒的位置",
  },
  ja: {
    name: "トゥイーン",
    meaning: "開始値と終了値の間の動きを、時間とイージング曲線から自動で補います。",
    prompt: "{target} で 400 ms の二次イーズインを使い、遅延時も 100 で止めてください。",
    task: "400 ms で 0 から 100 へ 2 次のイーズインで移動し、[0,200,400] ms の位置を返して",
  },
  es: {
    name: "Animación interpolada",
    meaning: "Calcula el movimiento entre dos valores a partir de una duración y una curva de aceleración.",
    prompt: "Anima de 0 a 100 en {target} en 400 ms con entrada cuadrática sin rebasar el final.",
    task: "Anima de 0 a 100 en 400 ms con aceleración cuadrática de entrada y devuelve las posiciones a los [0,200,400] ms",
  },
  ko: {
    name: "트윈 애니메이션",
    meaning: "지속 시간과 이징 곡선으로 두 값 사이의 움직임을 자동으로 채웁니다.",
    prompt: "{target}에서 400ms 이차 가속으로 0에서 100까지 이동하고 끝값을 고정해 주세요.",
    task: "400 ms 동안 0에서 100으로 이차 이즈인으로 이동하고 [0,200,400] ms일 때의 위치를 반환해 줘",
  },
  fr: {
    name: "Animation interpolée",
    meaning: "On calcule le mouvement entre deux valeurs à partir d’une durée et d’une courbe d’accélération.",
    prompt: "En {target} anime de 0 à 100 sur 400 ms avec accélération quadratique sans dépasser la cible.",
    task: "Anime de 0 à 100 en 400 ms avec une accélération quadratique en entrée et renvoie les positions à [0,200,400] ms",
  },
  tags: "Godot GDScript GSAP JavaScript Unity DOTween easing animation",
  related: ['lerp', 'easing', 'keyframe', 'bezier-curve'],
  demo: () => [0, 200, 400].map(elapsed => 100 * (elapsed / 400) ** 2),
  expected: [0, 25, 100],
} satisfies WordDefinition
