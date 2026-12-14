import type { VideoDefinition } from '../../types'

export default {
  phase: 4,
  order: 28,
  name: ["Pull-Back","拉镜头","ドリーアウト","Travelling de alejamiento","돌리 아웃","Travelling arrière"],
  meaning: [
    "Move backward to reveal the space around a subject.",
    "摄影机后退，把人物周围的环境逐渐交代出来。",
    "後退して周囲の空間を見せます。",
    "Retrocede para revelar el espacio alrededor.",
    "뒤로 이동해 주변 환경을 드러냅니다.",
    "Recule pour révéler l’environnement.",
  ],
  cue: [
    "Begin tight on her face. Retreat smoothly at fixed focal length until the entire platform surrounds her.",
    "从面部特写起幅，保持焦距平稳后退，最后让整座站台出现在她周围。",
    "顔のアップから焦点距離を変えずに後退し、ホーム全体を見せる。",
    "Empieza en el rostro. Retrocede suavemente sin variar la focal hasta ver el andén entero.",
    "얼굴에서 시작해 초점 거리를 유지하며 뒤로 물러나 승강장 전체를 보인다.",
    "Pars du visage puis recule à focale fixe jusqu’à voir tout le quai.",
  ],
  tags: "镜头语言 运镜 拉镜头 拉远 后退 dolly out pull out",
  related: ["zoom-in","push-in","pan"],
} satisfies VideoDefinition
