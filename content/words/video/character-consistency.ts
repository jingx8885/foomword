import type { VideoDefinition } from '../../types'

export default {
  phase: 1,
  order: 1,
  name: ["Character Consistency","人物一致性","キャラクターの一貫性","Consistencia del personaje","인물 일관성","Cohérence du personnage"],
  meaning: [
    "Keep identifying traits stable when the pose or framing changes.",
    "角度或景别变化时，仍能凭同一组特征认出是她。",
    "角度や画角が変わっても同じ人物と分かる特徴を保ちます。",
    "Conserva los rasgos que permiten reconocerla al cambiar de plano.",
    "구도나 자세가 달라져도 인물을 알아볼 특징을 유지합니다.",
    "Préserve ses traits distinctifs malgré le changement de cadre.",
  ],
  cue: [
    "Across the cut from waist-up to close-up, retain her blunt black bob, bronze hairpin and red scarf.",
    "从腰部中景切到面部特写，齐下巴的黑短发、黄铜发夹和红围巾始终不变。",
    "腰上から顔のアップに切り替えても黒いボブ、真鍮の髪留め、赤いマフラーを維持。",
    "Al cortar de cintura a primer plano conserva el pelo negro corto, el pasador de latón y la bufanda roja.",
    "허리 위에서 얼굴로 컷을 바꿔도 검은 단발, 황동 핀, 빨간 목도리를 유지한다.",
    "De la taille au gros plan, garde son carré noir, sa barrette en laiton et son écharpe rouge.",
  ],
  tags: "人物描写 角色一致性 锁脸 固定角色 identity continuity",
  related: ["facial-features","character-reference","wardrobe"],
} satisfies VideoDefinition
