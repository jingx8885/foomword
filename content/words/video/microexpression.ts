import type { VideoDefinition } from '../../types'

export default {
  phase: 2,
  order: 8,
  name: ["Microexpression","微表情","微表情","Microexpresión","미세 표정","Micro-expression"],
  meaning: [
    "A fleeting facial change suggests a feeling before she hides it.",
    "转瞬即逝的面部变化，让情绪短暂露出来。",
    "一瞬だけ表情が変わり、本心がのぞきます。",
    "Un gesto fugaz deja entrever una emoción.",
    "순간적인 얼굴 변화로 감정이 드러납니다.",
    "Un mouvement fugace trahit une émotion.",
  ],
  cue: [
    "In close-up, one corner of her mouth lifts for a fraction of a second, then settles. Her head stays still.",
    "面部特写，她一侧嘴角轻轻抬起，不到半秒又收住，头部始终不动。",
    "顔のアップ。頭は動かさず、片方の口角が一瞬上がってすぐ戻る。",
    "En primer plano, una comisura sube menos de medio segundo y vuelve a bajar. Cabeza quieta.",
    "얼굴 클로즈업. 고개는 고정하고 한쪽 입꼬리가 반 초도 안 되어 올라갔다 돌아온다.",
    "En gros plan, une commissure se lève moins d’une demi-seconde puis retombe. Tête immobile.",
  ],
  tags: "人物描写 微表情 嘴角 subtle expression",
  related: ["body-language","eyeline","head-turn"],
} satisfies VideoDefinition
