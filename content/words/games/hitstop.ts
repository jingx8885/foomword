import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 1,
  order: 37,
  en: {
    name: "Hitstop",
    meaning: "Freeze movement briefly on contact to give an object a stronger sense of weight.",
    task: "After a bounce at height 0, freeze the ball for two frames, then rise 3 px per frame. Return heights after frames 1 through 5",
  },
  zh: {
    name: "碰撞顿帧",
    meaning: "在接触瞬间短暂冻结运动，让碰撞更有分量。",
    task: "球在高度 0 处反弹，先暂停两帧，再每帧上升 3 像素，返回第 1 到 5 帧结束时的高度",
  },
  ja: {
    name: "ヒットストップ",
    meaning: "接触時に一瞬動きを止めて重みを伝えます。",
    task: "高さ 0 で弾んだ球を 2 フレーム止め、次から毎フレーム 3 px 上げて 1〜5 フレーム目の各終了時の高さを返して",
  },
  es: {
    name: "Pausa de impacto",
    meaning: "Una pausa breve al contacto da más sensación de peso.",
    task: "Tras rebotar a altura 0, congela la pelota dos fotogramas y luego súbela 3 px por fotograma. Devuelve las alturas al final de los fotogramas 1 a 5",
  },
  ko: {
    name: "히트 스톱",
    meaning: "접촉 순간 잠시 동작을 멈춰 무게감을 더합니다.",
    task: "높이 0에서 튀는 공을 두 프레임 멈추고 이후 매 프레임 3 px 올려 1~5프레임 종료 시 높이를 반환해 줘",
  },
  fr: {
    name: "Pause d’impact",
    meaning: "Une brève pause au contact donne une impression de poids.",
    task: "Après le rebond à hauteur 0, fige la balle deux images puis monte de 3 px par image. Renvoie les hauteurs à la fin des images 1 à 5",
  },
  tags: "Godot Unity C# GDScript game feel hit pause freeze frames",
  related: ['impact-frame', 'screen-shake', 'squash-and-stretch'],
  trial: {
    variable: "speed (px)",
    initial: 3,
    alternatives: {"1":[0,0,1,2,3],"5":[0,0,5,10,15]},
  },
  demo: (speed = 3) => {
    let height = 0
    let pause = 2
    return Array.from({ length: 5 }, () => {
      if (pause > 0) pause--
      else height += speed
      return height
    })
  },
  expected: [0, 0, 3, 6, 9],
} satisfies WordDefinition
