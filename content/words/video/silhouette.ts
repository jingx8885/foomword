import type { VideoDefinition } from '../../types'

export default {
  phase: 1,
  order: 5,
  name: ["Silhouette","人物剪影","シルエット","Silueta","실루엣","Silhouette"],
  meaning: [
    "Expose for a bright background so the body reads as a dark outline.",
    "按明亮背景曝光，让观众靠深色外轮廓辨认人物。",
    "背景に露出を合わせ、暗い輪郭で人物を見せます。",
    "Expón para el fondo brillante y deja la figura oscura.",
    "밝은 배경에 노출을 맞춰 인물을 어두운 윤곽으로 보입니다.",
    "Expose pour le fond lumineux afin de dessiner le contour sombre du corps.",
  ],
  cue: [
    "Expose for the bright sky behind her. Let the face go dark and leave space around the fluttering scarf.",
    "按她身后的亮天空曝光，脸部沉入暗处，让飘动的围巾轮廓与肩膀分开。",
    "明るい空に露出を合わせて顔を暗くし、揺れるマフラーを肩から離す。",
    "Expón para el cielo detrás de ella. Oscurece el rostro y separa la bufanda del hombro.",
    "뒤의 밝은 하늘에 노출을 맞추고 얼굴은 어둡게, 목도리는 어깨와 떨어져 날린다.",
    "Expose pour le ciel clair, laisse le visage dans l’ombre et détache l’écharpe de l’épaule.",
  ],
  tags: "人物描写 轮廓 逆光剪影 backlit",
  related: ["character-reference","hairstyle","character-consistency"],
} satisfies VideoDefinition
