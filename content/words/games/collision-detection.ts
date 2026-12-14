import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Collision Detection",
    meaning: "Determine when two shapes touch or overlap.",
    prompt: "Our {target} puzzle triggers pickups when edges merely touch. Require positive overlap on both axes and test exact contact and a one-pixel overlap.",
    task: "[x,x+2] vs [2,4] · x = [0,1,2,3] · overlap > 0",
  },
  zh: {
    name: "碰撞检测",
    meaning: "判断两个形状是否接触或重叠。",
    prompt: "{target} 解谜游戏里两个框刚碰边就触发收集。要求横竖两轴都有实际重叠，分别测贴边和重叠一个像素。",
    task: "[x,x+2] vs [2,4] · x = [0,1,2,3] · overlap > 0",
  },
  ja: {
    name: "衝突判定",
    meaning: "図形の接触や重なりを調べます。",
    prompt: "{target} で両軸の重なりを必須にし、接触だけと 1 画素の重なりをテストしてください。",
    task: "[x,x+2] vs [2,4] · x = [0,1,2,3] · overlap > 0",
  },
  es: {
    name: "Detección de colisiones",
    meaning: "Detecta contacto o solapamiento.",
    prompt: "Exige solapamiento en ambos ejes en {target} y prueba contacto exacto y un píxel de cruce.",
    task: "[x,x+2] vs [2,4] · x = [0,1,2,3] · overlap > 0",
  },
  ko: {
    name: "충돌 감지",
    meaning: "도형의 접촉이나 겹침을 판정해요.",
    prompt: "{target}에서 두 축이 모두 겹쳐야 수집하고 접촉과 1픽셀 겹침을 시험해 주세요.",
    task: "[x,x+2] vs [2,4] · x = [0,1,2,3] · overlap > 0",
  },
  fr: {
    name: "Détection des collisions",
    meaning: "Détermine le contact ou le chevauchement.",
    prompt: "En {target} exige un recouvrement sur les deux axes et teste contact et chevauchement d’un pixel.",
    task: "[x,x+2] vs [2,4] · x = [0,1,2,3] · overlap > 0",
  },
  tags: "overlap aabb physics 碰撞检测",
  related: ['input-mapping', 'character-controller', 'camera-follow'],
  demo: () => {
    return [0,1,2,3].map(left => left < 4 && left + 2 > 2)
  },
  expected: [false,true,true,true],
} satisfies WordDefinition
