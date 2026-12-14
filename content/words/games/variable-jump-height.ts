import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 11,
  order: 42,
  en: {
    name: "Variable Jump Height",
    meaning: "Let a short tap cut upward speed so holding the jump button produces a higher jump.",
    prompt: "Short taps and long presses produce the same jump in {target}. Reduce upward velocity on early release and compare peak heights under identical gravity.",
    task: "Start at height 0 with upward speed 8. A tap immediately halves the speed. Move then subtract 2 from speed each tick. Return peak heights for tap and hold",
  },
  zh: {
    name: "可变跳跃高度",
    meaning: "松开按键时削减上升速度，让轻点小跳、长按高跳。",
    prompt: "{target} 跳跃轻点和长按一样高。提前松开时削减上升速度，同一重力下比较两种操作的最高点。",
    task: "从高度 0 以速度 8 向上跳，轻点立刻将速度减半。每步先移动再将速度减 2，返回轻点和长按的最高点",
  },
  ja: {
    name: "可変ジャンプ",
    meaning: "早くボタンを離すと上昇速度が減り、長押しで高く跳べます。",
    prompt: "{target} で早く離すと上昇速度を下げ、同じ重力で高さを比較してください。",
    task: "高さ 0、上昇速度 8 から短押しでは直ちに速度を半減。毎回移動後に速度を 2 減らし、短押しと長押しの最高点を返して",
  },
  es: {
    name: "Altura de salto variable",
    meaning: "Soltar pronto el botón reduce la velocidad ascendente para saltar más alto al mantenerlo.",
    prompt: "En {target} reduce velocidad al soltar antes y compara alturas con igual gravedad.",
    task: "Desde altura 0 y velocidad 8, un toque breve reduce la velocidad a la mitad de inmediato. Mueve y luego resta 2 a la velocidad por paso. Devuelve las alturas máximas con toque y pulsación larga",
  },
  ko: {
    name: "가변 점프 높이",
    meaning: "버튼을 일찍 떼면 상승 속도가 줄어 길게 누를수록 높이 뜁니다.",
    prompt: "{target}에서 일찍 놓으면 상승 속도를 줄이고 같은 중력에서 높이를 비교해 주세요.",
    task: "높이 0, 상승 속도 8에서 짧게 누르면 즉시 속도를 절반으로 줄여 줘. 매 틱 이동 후 속도를 2씩 줄일 때 짧게 누르기와 길게 누르기의 최고 높이를 반환해 줘",
  },
  fr: {
    name: "Hauteur de saut variable",
    meaning: "Un relâchement rapide réduit la vitesse ascendante pour que le maintien du bouton donne un saut plus haut.",
    prompt: "En {target} réduis la vitesse au relâchement anticipé et compare les hauteurs à gravité égale.",
    task: "Pars de la hauteur 0 à vitesse 8. Un appui bref divise aussitôt la vitesse par deux. Déplace puis réduis la vitesse de 2 à chaque pas. Renvoie les sommets pour un appui bref puis prolongé",
  },
  tags: "Godot GDScript C# Unity platformer input jump cut game feel",
  related: ['jump-buffer', 'coyote-time'],
  demo: () => [false, true].map(held => {
    let speed = held ? 8 : 8 / 2
    let height = 0
    while (speed > 0) {
      height += speed
      speed -= 2
    }
    return height
  }),
  expected: [6, 20],
} satisfies WordDefinition
