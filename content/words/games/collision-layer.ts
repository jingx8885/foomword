import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 5,
  order: 18,
  en: {
    name: "Collision Layer",
    meaning: "Group objects by layer so a bit mask can select which groups to detect.",
    prompt: "Pickups in {target} react to decorative particles. Restrict the collision mask to player and companion layers and test every layer bit.",
    task: "Return the layer bits in [1,2,4,8] that match collision mask 5",
  },
  zh: {
    name: "碰撞层",
    meaning: "把物体分层，用位掩码选出需要检测的组。",
    prompt: "{target} 收集物被装饰粒子触发了。碰撞掩码只保留玩家和伙伴层，逐层验证过滤结果。",
    task: "从 [1,2,4,8] 中返回碰撞掩码 5 能检测到的层位",
  },
  ja: {
    name: "衝突レイヤー",
    meaning: "物体をレイヤーに分け、ビットマスクで検出対象を選びます。",
    prompt: "{target} の取得判定をプレイヤーと仲間の層に絞り各ビットを試してください。",
    task: "[1,2,4,8] から衝突マスク 5 に一致するレイヤーのビットを返して",
  },
  es: {
    name: "Capa de colisión",
    meaning: "Agrupa los objetos en capas para elegir con una máscara de bits cuáles detectar.",
    prompt: "Limita en {target} la máscara al jugador y su acompañante y prueba cada capa.",
    task: "Devuelve los bits de capa de [1,2,4,8] que coinciden con la máscara de colisión 5",
  },
  ko: {
    name: "충돌 레이어",
    meaning: "물체를 레이어로 묶고 비트 마스크로 감지할 그룹을 선택합니다.",
    prompt: "{target}에서 플레이어와 동료 레이어만 허용하고 각 비트를 검사해 주세요.",
    task: "[1,2,4,8] 중 충돌 마스크 5에 해당하는 레이어 비트를 반환해 줘",
  },
  fr: {
    name: "Couche de collision",
    meaning: "On regroupe les objets en couches et un masque de bits sélectionne les groupes à détecter.",
    prompt: "En {target} limite le masque au joueur et au compagnon et teste chaque couche.",
    task: "Dans [1,2,4,8], renvoie les bits de couche retenus par le masque de collision 5",
  },
  tags: "Godot Unity physics bitmask C# GDScript",
  related: ['raycasting', 'hitbox', 'trigger-volume', 'rigid-body'],
  demo: () => [1, 2, 4, 8].filter(layer => (layer & 5) !== 0),
  expected: [1, 4],
} satisfies WordDefinition
