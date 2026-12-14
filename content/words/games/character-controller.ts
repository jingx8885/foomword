import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Character Controller",
    meaning: "Turns player intent into constrained character motion.",
    prompt: "The {target} character runs faster on high-refresh screens. Integrate speed with elapsed time and compare one second of movement at 30 and 120 FPS.",
    task: "direction [1,1,−1] · speed 5 m/s · Δt 0.2 s",
  },
  zh: {
    name: "角色控制器",
    meaning: "把玩家意图转换成受速度、碰撞等约束的角色运动。",
    prompt: "{target} 角色在高刷屏上跑得更快。按实际经过时间更新位置，比较 30 帧和 120 帧下一秒走过的距离。",
    task: "direction [1,1,−1] · speed 5 m/s · Δt 0.2 s",
  },
  ja: {
    name: "キャラクター制御",
    meaning: "入力を制約付きの移動に変換します。",
    prompt: "{target} で経過時間を使い 30 と 120 FPS の 1 秒間の距離を比べてください。",
    task: "direction [1,1,−1] · speed 5 m/s · Δt 0.2 s",
  },
  es: {
    name: "Controlador de personaje",
    meaning: "Convierte la intención en movimiento con restricciones.",
    prompt: "Usa tiempo transcurrido en {target} y compara un segundo a 30 y 120 FPS.",
    task: "direction [1,1,−1] · speed 5 m/s · Δt 0.2 s",
  },
  ko: {
    name: "캐릭터 컨트롤러",
    meaning: "입력을 제약에 맞는 움직임으로 바꿔요.",
    prompt: "{target}에서 경과 시간을 반영해 30과 120 FPS의 1초 이동 거리를 비교해 주세요.",
    task: "direction [1,1,−1] · speed 5 m/s · Δt 0.2 s",
  },
  fr: {
    name: "Contrôleur de personnage",
    meaning: "Transforme les commandes en mouvement contraint.",
    prompt: "Utilise le temps écoulé en {target} et compare une seconde à 30 et 120 images/s.",
    task: "direction [1,1,−1] · speed 5 m/s · Δt 0.2 s",
  },
  tags: "movement speed player physics 移动",
  related: ['input-mapping', 'collision-detection', 'camera-follow'],
  demo: () => {
    let position = 0
    return [1,1,-1].map(direction => {
      position += direction * 5 * 0.2
      return position
    })
  },
  expected: [1,2,1],
} satisfies WordDefinition
