import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 5,
  order: 18,
  en: {
    name: "Collision Layer",
    meaning: "Group objects by layer so a bit mask can select which groups to detect.",
    task: "Return the layer bits in [1,2,4,8] that match collision mask 5",
  },
  zh: {
    name: "碰撞层",
    meaning: "把物体分层，用位掩码选出需要检测的组。",
    task: "从 [1,2,4,8] 中返回碰撞掩码 5 能检测到的层位",
  },
  ja: {
    name: "衝突レイヤー",
    meaning: "物体をレイヤーに分け、ビットマスクで検出対象を選びます。",
    task: "[1,2,4,8] から衝突マスク 5 に一致するレイヤーのビットを返して",
  },
  es: {
    name: "Capa de colisión",
    meaning: "Agrupa los objetos en capas para elegir con una máscara de bits cuáles detectar.",
    task: "Devuelve los bits de capa de [1,2,4,8] que coinciden con la máscara de colisión 5",
  },
  ko: {
    name: "충돌 레이어",
    meaning: "물체를 레이어로 묶고 비트 마스크로 감지할 그룹을 선택합니다.",
    task: "[1,2,4,8] 중 충돌 마스크 5에 해당하는 레이어 비트를 반환해 줘",
  },
  fr: {
    name: "Couche de collision",
    meaning: "On regroupe les objets en couches et un masque de bits sélectionne les groupes à détecter.",
    task: "Dans [1,2,4,8], renvoie les bits de couche retenus par le masque de collision 5",
  },
  tags: "Godot Unity physics bitmask C# GDScript",
  related: ['raycasting', 'hitbox', 'trigger-volume', 'rigid-body'],
  demo: () => [1, 2, 4, 8].filter(layer => (layer & 5) !== 0),
  expected: [1, 4],
} satisfies WordDefinition
