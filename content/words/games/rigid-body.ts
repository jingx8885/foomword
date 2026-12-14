import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 1,
  order: 19,
  en: {
    name: "Rigid Body",
    meaning: "A physics object moves and rotates under forces while retaining its shape.",
    prompt: "Light and heavy crates in {target} move equally after the same push. Apply an impulse at the center of mass and verify velocity change scales inversely with mass.",
    task: "Apply a centered impulse of 6 N·s to a 2 kg rigid body at rest and return its speed in m/s",
  },
  zh: {
    name: "刚体",
    meaning: "在力的作用下平移或旋转，形状保持不变的物理对象。",
    prompt: "{target} 轻重箱子推一下跑得一样快。在质心施加相同冲量，检查速度变化是否和质量成反比。",
    task: "对静止的 2 千克刚体沿质心施加 6 牛秒冲量，返回速度大小，单位米/秒",
  },
  ja: {
    name: "剛体",
    meaning: "力を受けて移動や回転をしても形が変わらない物体です。",
    prompt: "{target} で箱の重心に同じ力積を与え、速度変化が質量に反比例するか確認してください。",
    task: "静止した質量 2 kg の剛体の重心に 6 N·s の力積を加え、速さを m/s で返して",
  },
  es: {
    name: "Cuerpo rígido",
    meaning: "Un cuerpo que se desplaza y gira bajo la acción de fuerzas conservando su forma.",
    prompt: "Aplica el mismo impulso al centro en {target} y compara el cambio de velocidad según masa.",
    task: "Aplica un impulso de 6 N·s al centro de masa de un cuerpo de 2 kg en reposo y devuelve su rapidez en m/s",
  },
  ko: {
    name: "강체",
    meaning: "힘을 받아 이동하거나 회전해도 모양은 변하지 않는 물체입니다.",
    prompt: "{target}에서 무게중심에 같은 충격량을 주고 질량에 따른 속도 변화를 확인해 주세요.",
    task: "정지한 2 kg 강체의 질량 중심에 6 N·s 충격량을 가하고 속력을 m/s로 반환해 줘",
  },
  fr: {
    name: "Corps rigide",
    meaning: "Ce corps se déplace et tourne sous l’effet des forces tout en gardant sa forme.",
    prompt: "En {target} applique la même impulsion au centre et vérifie la relation inverse avec la masse.",
    task: "Applique une impulsion de 6 N·s au centre de masse d’un corps de 2 kg au repos et renvoie sa vitesse en m/s",
  },
  tags: "Godot RigidBody Unity C# C++ physics momentum",
  related: ['raycasting', 'hitbox', 'collision-layer', 'trigger-volume'],
  demo: () => {
    const impulse = 6
    const mass = 2
    return 0 + impulse / mass
  },
  expected: 3,
} satisfies WordDefinition
