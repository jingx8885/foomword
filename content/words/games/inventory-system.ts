import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 8,
  order: 50,
  en: {
    name: "Inventory System",
    meaning: "Track collected items, their quantities and how much each slot can hold.",
    task: "Add 7 apples to slots [8,0,0] from left to right with a limit of 10 per slot. Return the final counts",
  },
  zh: {
    name: "背包系统",
    meaning: "记录收集的物品、数量和每个背包格子的堆叠上限。",
    task: "把 7 个苹果从左到右放入已有 [8,0,0] 个苹果的格子，每格上限 10，返回最终数量",
  },
  ja: {
    name: "インベントリシステム",
    meaning: "集めたアイテムの種類、数量、各枠の上限を管理します。",
    task: "各枠の上限 10 で [8,0,0] の枠に左からリンゴを 7 個追加し、最後の個数を返して",
  },
  es: {
    name: "Sistema de inventario",
    meaning: "Registra objetos recogidos, cantidades y capacidad de cada casilla.",
    task: "Añade 7 manzanas de izquierda a derecha a [8,0,0] con límite de 10 por casilla y devuelve las cantidades finales",
  },
  ko: {
    name: "인벤토리 시스템",
    meaning: "수집한 아이템의 종류와 수량, 칸별 보관 한도를 관리합니다.",
    task: "칸마다 최대 10개까지 담을 때 [8,0,0]에 왼쪽부터 사과 7개를 추가하고 최종 수량을 반환해 줘",
  },
  fr: {
    name: "Système d’inventaire",
    meaning: "On suit les objets collectés, leur quantité et la capacité de chaque case.",
    task: "Ajoute 7 pommes de gauche à droite dans [8,0,0] avec 10 par case au maximum et renvoie les quantités finales",
  },
  tags: "Unity Godot GDScript C# RPG gameplay inventory item stack",
  related: ['entity-component-system', 'state-management'],
  demo: () => {
    let remaining = 7
    return [8, 0, 0].map(count => {
      const added = Math.min(10 - count, remaining)
      remaining -= added
      return count + added
    })
  },
  expected: [10, 5, 0],
} satisfies WordDefinition
