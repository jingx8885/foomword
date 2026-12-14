import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 2,
  order: 38,
  en: {
    name: "Impact Frame",
    meaning: "A brief change of color or silhouette makes a moment of contact stand out.",
    prompt: "Make the {target} ball flash white only on its contact frame. Restore blue on the next frame even during repeated bounces.",
    task: "For frames 1 to 5, draw a blue ball that turns white only on frame 3 when it touches the floor. Return the color names in English",
  },
  zh: {
    name: "冲击帧",
    meaning: "碰撞时短暂改变颜色或剪影，突出接触瞬间。",
    prompt: "{target} 蓝球触地那一帧闪白，下一帧恢复蓝色，连续反弹也不能常亮。",
    task: "绘制第 1 至 5 帧的小蓝球，仅在触地的第 3 帧变白，按顺序返回英文颜色名",
  },
  ja: {
    name: "インパクトフレーム",
    meaning: "一瞬だけ色やシルエットを変えて接触を際立たせます。",
    prompt: "{target} の球は接触フレームだけ白くし次で青に戻してください。",
    task: "1〜5 フレーム目の青い球が接地する 3 フレーム目だけ白くなるようにし、順に英語の色名を返して",
  },
  es: {
    name: "Fotograma de impacto",
    meaning: "Un cambio breve de color o silueta destaca el instante de contacto.",
    prompt: "En {target} ilumina la pelota solo al tocar y vuelve al azul al siguiente cuadro.",
    task: "Del fotograma 1 al 5, haz que una pelota azul sea blanca solo al tocar el suelo en el 3. Devuelve los nombres de los colores en inglés",
  },
  ko: {
    name: "임팩트 프레임",
    meaning: "색이나 실루엣을 잠깐 바꿔 접촉 순간을 강조합니다.",
    prompt: "{target} 공은 접촉 프레임만 흰색으로 바꾸고 다음에 파란색으로 돌려 주세요.",
    task: "1~5프레임에서 파란 공이 땅에 닿는 3프레임에만 흰색이 되게 하고 영어 색상명을 순서대로 반환해 줘",
  },
  fr: {
    name: "Image d’impact",
    meaning: "Un bref changement de couleur ou de silhouette souligne le contact.",
    prompt: "En {target} rends la balle blanche au contact puis bleue dès l’image suivante.",
    task: "Des images 1 à 5, la balle bleue devient blanche uniquement au contact du sol à l’image 3. Renvoie les noms de couleur en anglais",
  },
  tags: "Godot Unity GLSL VFX animation game feel flash",
  related: ['hitstop', 'screen-shake', 'squash-and-stretch'],
  demo: () => [1, 2, 3, 4, 5].map(frame => frame === 3 ? 'white' : 'blue'),
  expected: ['blue', 'blue', 'white', 'blue', 'blue'],
} satisfies WordDefinition
