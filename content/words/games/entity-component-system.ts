import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 6,
  order: 12,
  en: {
    name: "Entity Component System",
    meaning: "Entities identify objects, components hold data and systems process entities with matching components.",
    prompt: "Our {target} movement system touches static scenery. Query only entities with both position and velocity and verify scenery stays fixed.",
    task: "For positions [2,8,1] and velocities [3,null,-1], update only entities with velocity for one tick and return positions",
  },
  zh: {
    name: "实体组件系统",
    meaning: "实体标识对象，组件保存数据，系统批量处理拥有指定组件的实体。",
    prompt: "{target} 移动系统把静态布景也动了。只处理同时有位置和速度组件的实体，核对没有速度的对象保持原位。",
    task: "位置为 [2,8,1]、速度为 [3,null,-1]，只更新有速度组件的实体一步并返回位置",
  },
  ja: {
    name: "エンティティ・コンポーネント・システム",
    meaning: "エンティティで物を識別し、コンポーネントにデータを置き、システムが条件に合う物を処理します。",
    prompt: "{target} で位置と速度があるエンティティだけ動かし背景を固定してください。",
    task: "位置 [2,8,1]、速度 [3,null,-1] で速度のあるエンティティだけを 1 ステップ更新し、位置を返して",
  },
  es: {
    name: "Sistema de entidades y componentes",
    meaning: "Las entidades identifican objetos, los componentes guardan datos y los sistemas procesan las entidades que tienen los componentes adecuados.",
    prompt: "En {target} mueve solo entidades con posición y velocidad y deja fijo el decorado.",
    task: "Con posiciones [2,8,1] y velocidades [3,null,-1], actualiza un paso solo las entidades con velocidad y devuelve las posiciones",
  },
  ko: {
    name: "엔티티 컴포넌트 시스템",
    meaning: "엔티티는 객체를 식별하고 컴포넌트는 데이터를 저장하며 시스템은 필요한 컴포넌트가 있는 엔티티를 처리합니다.",
    prompt: "{target}에서 위치와 속도 컴포넌트가 모두 있는 엔티티만 이동해 주세요.",
    task: "위치 [2,8,1], 속도 [3,null,-1]에서 속도가 있는 엔티티만 한 틱 갱신하고 위치를 반환해 줘",
  },
  fr: {
    name: "Système entité-composant",
    meaning: "Les entités identifient les objets, les composants stockent les données et les systèmes traitent les entités dotées des composants requis.",
    prompt: "En {target} déplace seulement les entités avec position et vitesse et garde le décor fixe.",
    task: "Avec les positions [2,8,1] et vitesses [3,null,-1], avance d’un pas les seules entités ayant une vitesse et renvoie les positions",
  },
  tags: "ECS DOTS Unity C# Bevy Rust C++ architecture",
  related: ['state-machine', 'behavior-tree', 'inventory-system', 'state-management'],
  demo: () => {
    const positions = [2, 8, 1]
    const velocities = [3, null, -1]
    return positions.map((position, index) => {
      const velocity = velocities[index]
      return velocity == null ? position : position + velocity
    })
  },
  expected: [5, 8, 0],
} satisfies WordDefinition
