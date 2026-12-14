import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 8,
  order: 28,
  en: {
    name: "Shader",
    meaning: "A small GPU program can shape geometry or decide how each fragment looks.",
    prompt: "Add an invert toggle to the {target} sprite material. Test RGB [{input},120,255], invert only the color channels and leave alpha unchanged.",
    task: "Simulate a fragment shader that inverts 8-bit RGB [{input},120,255] and return the new color",
  },
  zh: {
    name: "着色器",
    meaning: "运行在 GPU 上的小程序，可以改变几何形状或决定每个片元的外观。",
    prompt: "{target} 精灵材质加个反色开关。拿 RGB [{input},120,255] 核对反色结果，只改颜色，透明度别动。",
    task: "模拟片元着色器，将 8 位 RGB [{input},120,255] 反色并返回新颜色",
  },
  ja: {
    name: "シェーダー",
    meaning: "GPU 上で動く小さなプログラムで、形状や各フラグメントの見た目を決めます。",
    prompt: "{target} の反転を RGB [{input},120,255] で試し、アルファを維持してください。",
    task: "フラグメントシェーダーを模擬し、8 ビット RGB [{input},120,255] を反転した色を返して",
  },
  es: {
    name: "Sombreador",
    meaning: "Un programa pequeño de la GPU puede cambiar la geometría o definir el aspecto de cada fragmento.",
    prompt: "En {target} invierte RGB [{input},120,255] en el material sin alterar alfa.",
    task: "Simula un sombreador de fragmentos que invierte el RGB de 8 bits [{input},120,255] y devuelve el nuevo color",
  },
  ko: {
    name: "셰이더",
    meaning: "GPU에서 실행되는 작은 프로그램으로 기하 구조나 각 프래그먼트의 모양을 정합니다.",
    prompt: "{target} 셰이더에서 RGB [{input},120,255]를 반전하고 알파는 유지해 주세요.",
    task: "프래그먼트 셰이더를 모사해 8비트 RGB [{input},120,255]를 반전한 색상을 반환해 줘",
  },
  fr: {
    name: "Shader",
    meaning: "Un petit programme sur le GPU modifie la géométrie ou définit l’aspect de chaque fragment.",
    prompt: "En {target} inverse les canaux RVB [{input},120,255] sans modifier l’alpha.",
    task: "Simule un shader de fragments qui inverse la couleur RVB 8 bits [{input},120,255] et renvoie la nouvelle couleur",
  },
  tags: "GLSL HLSL WGSL GPU WebGL Unity Godot fragment color",
  related: ['depth-buffer', 'deferred-rendering', 'draw-call', 'ambient-occlusion', 'bloom', 'anti-aliasing'],
  trial: {
    variable: "red",
    initial: 40,
    alternatives: {"128":[127,135,0],"255":[0,135,0]},
  },
  effect: [
    "Inverting red {input} gives {0}. The resulting color is RGB({value}).",
    "红色通道由 {input} 反转为 {0}，最终颜色是 RGB({value})。",
    "赤の {input} は反転して {0}。結果は RGB({value})。",
    "El rojo pasa de {input} a {0}. Resultado: RGB({value}).",
    "빨강이 {input}에서 {0}로 반전됩니다. 결과는 RGB({value})입니다.",
    "Le rouge passe de {input} à {0}. Couleur finale : RGB({value}).",
  ],
  demo: (red = 40) => [red, 120, 255].map(channel => 255 - channel),
  expected: [215, 135, 0],
} satisfies WordDefinition
