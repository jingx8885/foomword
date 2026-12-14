import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 9,
  order: 27,
  en: {
    name: "Skeletal Animation",
    meaning: "Animate linked bones so each parent transformation carries its children along.",
    prompt: "The {target} character’s hand detaches when the arm rotates. Apply the parent transform to the local wrist position and test a 90° turn.",
    task: "Rotate a parent at the origin 90° counterclockwise in a y-up plane and return the integer world position of its child at local (3,0)",
  },
  zh: {
    name: "骨骼动画",
    meaning: "通过骨骼层级驱动动画，让子骨骼跟随父骨骼变换。",
    prompt: "{target} 角色转动手臂时手腕脱节。把父骨骼变换应用到手腕局部坐标，转 90° 核对世界位置。",
    task: "在 y 轴向上的平面中，把原点处的父骨骼逆时针旋转 90°，返回局部位置 (3,0) 的子骨骼的整数世界坐标",
  },
  ja: {
    name: "スケルタルアニメーション",
    meaning: "骨を階層でつなぎ、親の変換に子の骨も追従させます。",
    prompt: "{target} で親の変換を手首に適用し 90° 回転を確認してください。",
    task: "y 軸が上向きの平面で原点の親を反時計回りに 90° 回し、局所座標 (3,0) の子のワールド座標を整数で返して",
  },
  es: {
    name: "Animación esquelética",
    meaning: "Anima huesos enlazados para que los hijos sigan las transformaciones del padre.",
    prompt: "Aplica en {target} la transformación del padre a la muñeca y prueba 90°.",
    task: "Con el eje y hacia arriba, gira el padre en el origen 90° en sentido antihorario y devuelve las coordenadas globales enteras del hijo situado en (3,0) local",
  },
  ko: {
    name: "스켈레탈 애니메이션",
    meaning: "뼈를 계층으로 연결해 부모 뼈의 변환을 자식 뼈에 전달합니다.",
    prompt: "{target} 손목에 부모 변환을 적용해 90도 회전을 검사해 주세요.",
    task: "y축이 위인 평면에서 원점의 부모 뼈를 반시계 방향으로 90° 회전하고 로컬 위치 (3,0)인 자식의 월드 좌표를 정수로 반환해 줘",
  },
  fr: {
    name: "Animation squelettique",
    meaning: "Les os sont liés pour que chaque transformation du parent entraîne ses enfants.",
    prompt: "En {target} applique la transformation du parent au poignet et teste 90°.",
    task: "Avec l’axe y vers le haut, tourne le parent à l’origine de 90° dans le sens antihoraire et renvoie les coordonnées mondiales entières de l’enfant en (3,0) local",
  },
  tags: "Blender Godot Unity rigging transform bones 2D 3D",
  related: ['quaternion', 'affine-transformation'],
  demo: () => {
    const angle = Math.PI / 2
    return [Math.round(3 * Math.cos(angle)), Math.round(3 * Math.sin(angle))]
  },
  expected: [0, 3],
} satisfies WordDefinition
