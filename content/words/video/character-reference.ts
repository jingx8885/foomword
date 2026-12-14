import type { VideoDefinition } from '../../types'

export default {
  phase: 1,
  order: 6,
  name: ["Character Reference","人物参考图","人物参照画像","Referencia de personaje","인물 참조 이미지","Référence du personnage"],
  meaning: [
    "If supported, supply a portrait for identity, not necessarily for pose or framing.",
    "在支持角色参考的模型里用肖像约束身份，不必照搬姿势和构图。",
    "対応モデルで顔写真を参照し、ポーズや画角は別に指定します。",
    "En modelos compatibles, usa un retrato para la identidad sin copiar la pose.",
    "지원 모델에서 인물 사진으로 정체성을 유지하되 자세는 따로 정합니다.",
    "Sur un modèle compatible, fournis un portrait sans imposer sa pose.",
  ],
  cue: [
    "Use the supplied portrait for her face and hairpin only. Keep the same person, but widen to show her coat.",
    "用随附肖像固定脸型和发夹。仍是同一个人，镜头放宽，露出她的雨衣。",
    "添付の肖像を顔と髪留めの参考にし、同じ人をコートまで広く写す。",
    "Usa el retrato adjunto solo para el rostro y el pasador. Abre el encuadre para mostrar su abrigo.",
    "첨부 사진의 얼굴과 핀만 참조하고 같은 인물의 우비가 보이도록 넓게 담는다.",
    "Utilise le portrait joint pour son visage et sa barrette. Élargis le cadre pour montrer son manteau.",
  ],
  tags: "人物描写 参考图 角色参考 锁定形象 reference image image-to-video 图生视频",
  related: ["character-consistency","silhouette","facial-features"],
} satisfies VideoDefinition
