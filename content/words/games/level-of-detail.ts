import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 3,
  order: 32,
  en: {
    name: "Level of Detail",
    meaning: "Switch distant objects to simpler models to reduce rendering work.",
    task: "Return model levels for distances [5,30,90], using 0 below 20, 1 from 20 to below 60, and 2 otherwise",
  },
  zh: {
    name: "细节层次",
    meaning: "让远处的物体换用更简单的模型，降低渲染开销。",
    task: "距离小于 20 用模型 0，20 到不足 60 用 1，其余用 2，返回距离 [5,30,90] 对应的模型级别",
  },
  ja: {
    name: "詳細度レベル",
    meaning: "遠くの物体をより単純なモデルに切り替え、描画負荷を抑えます。",
    task: "距離 20 未満なら 0、20 以上 60 未満なら 1、他は 2 として、距離 [5,30,90] のモデルレベルを返して",
  },
  es: {
    name: "Nivel de detalle",
    meaning: "Cambia los objetos lejanos a modelos más simples para reducir el trabajo de renderizado.",
    task: "Para distancias [5,30,90], devuelve el nivel 0 por debajo de 20, el 1 desde 20 hasta menos de 60 y el 2 en el resto",
  },
  ko: {
    name: "세부 수준",
    meaning: "먼 물체는 단순한 모델로 전환해 렌더링 부하를 줄입니다.",
    task: "20 미만은 0, 20 이상 60 미만은 1, 나머지는 2로 정하고 거리 [5,30,90]의 모델 레벨을 반환해 줘",
  },
  fr: {
    name: "Niveau de détail",
    meaning: "Des modèles plus simples pour les objets lointains réduisent le coût du rendu.",
    task: "Pour les distances [5,30,90], renvoie le niveau 0 en dessous de 20, le niveau 1 de 20 inclus à 60 exclu et le niveau 2 sinon",
  },
  tags: "LOD Unity Godot Unreal Three.js 3D rendering performance",
  related: ['frustum-culling', 'occlusion-culling'],
  demo: () => [5, 30, 90].map(distance => distance < 20 ? 0 : distance < 60 ? 1 : 2),
  expected: [0, 1, 2],
} satisfies WordDefinition
