import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 7,
  order: 23,
  en: {
    name: "Procedural Generation",
    meaning: "Generate levels from rules and a seed so the same world can be rebuilt.",
    prompt: "A reported {target} map is impossible to recreate. Save the generation seed and assert the same seed reproduces the same tile layout.",
    task: "Start with seed 2 and return four terrain heights, updating seed=(5×seed+1) mod 16 before each height",
  },
  zh: {
    name: "程序化生成",
    meaning: "用规则和种子生成关卡，相同种子可以复现相同世界。",
    prompt: "{target} 随机地图复现不了玩家反馈的问题。保存生成种子，相同种子重新进图要得到同样的瓦片布局。",
    task: "初始种子为 2，每次先按 seed=(5×seed+1) mod 16 更新，再取种子为地形高度，返回四个高度",
  },
  ja: {
    name: "プロシージャル生成",
    meaning: "規則とシードを使ってステージを生成し、同じ世界を再現できるようにします。",
    prompt: "{target} で生成シードを保存し、同じシードで同じ地形を再現してください。",
    task: "シード 2 から毎回先に seed=(5×seed+1) mod 16 で更新し、シードを地形の高さとして 4 個返して",
  },
  es: {
    name: "Generación procedimental",
    meaning: "Genera niveles con reglas y una semilla que permiten reconstruir el mismo mundo.",
    prompt: "Guarda la semilla en {target} y verifica que regenere el mismo mapa.",
    task: "Parte de la semilla 2, actualiza seed=(5×seed+1) mod 16 antes de cada paso y devuelve las cuatro semillas obtenidas como alturas del terreno",
  },
  ko: {
    name: "절차적 생성",
    meaning: "규칙과 시드로 레벨을 생성해 같은 세계를 재현할 수 있게 합니다.",
    prompt: "{target} 맵 생성 시드를 저장하고 같은 시드로 동일한 배치를 재현해 주세요.",
    task: "시드 2에서 매번 seed=(5×seed+1) mod 16으로 먼저 갱신하고 시드를 지형 높이로 삼아 4개 반환해 줘",
  },
  fr: {
    name: "Génération procédurale",
    meaning: "Des règles et une graine génèrent des niveaux et permettent de recréer le même monde.",
    prompt: "En {target} sauvegarde la graine et vérifie qu’elle reproduit la même carte.",
    task: "Pars de la graine 2, applique seed=(5×seed+1) mod 16 avant chaque hauteur et renvoie les quatre graines obtenues comme hauteurs du terrain",
  },
  tags: "PCG PRNG seed terrain Godot GDScript C++ Unity",
  related: ['tilemap', 'pathfinding', 'navmesh'],
  demo: () => {
    let seed = 2
    return Array.from({ length: 4 }, () => {
      seed = (5 * seed + 1) % 16
      return seed
    })
  },
  expected: [11, 8, 9, 14],
} satisfies WordDefinition
