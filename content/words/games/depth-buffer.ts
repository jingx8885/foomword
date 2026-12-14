import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 7,
  order: 30,
  en: {
    name: "Depth Buffer",
    meaning: "Store depth per sample so nearer surfaces can hide more distant ones.",
    prompt: "Far geometry hides near surfaces in {target}. Clear depth each frame and verify the closest fragment wins regardless of draw order.",
    task: "Starting at depth 1, use a strict less-than depth test on [0.7,0.2,0.4] at one pixel and return each pass flag",
  },
  zh: {
    name: "深度缓冲",
    meaning: "为每个采样点保存深度，使近处表面能够遮住远处表面。",
    prompt: "{target} 远处物体把近处挡住了。每帧清深度，调换绘制顺序后最近的片元仍要可见。",
    task: "像素初始深度为 1，依次以严格小于规则测试并写入 [0.7,0.2,0.4]，返回每次是否通过",
  },
  ja: {
    name: "深度バッファ",
    meaning: "サンプルごとに奥行きを記録し、手前の面が奥の面を隠すようにします。",
    prompt: "{target} で深度を毎回消去し描画順を変えても手前を表示してください。",
    task: "初期深度 1 のピクセルで [0.7,0.2,0.4] を順にテストし、現在値より小さいときだけ更新して各回の成否を返して",
  },
  es: {
    name: "Búfer de profundidad",
    meaning: "Guarda la profundidad por muestra para que las superficies cercanas oculten las lejanas.",
    prompt: "Limpia profundidad por cuadro en {target} y verifica que el fragmento cercano gane siempre.",
    task: "Desde profundidad 1 en un píxel, prueba [0.7,0.2,0.4] en orden, actualiza solo si el valor es estrictamente menor y devuelve cada resultado booleano",
  },
  ko: {
    name: "깊이 버퍼",
    meaning: "샘플마다 깊이를 저장해 가까운 표면이 먼 표면을 가리게 합니다.",
    prompt: "{target} 깊이를 매 프레임 초기화해 순서와 무관하게 가까운 조각을 표시해 주세요.",
    task: "초기 깊이가 1인 픽셀에 [0.7,0.2,0.4]를 순서대로 시험해 현재 값보다 작을 때만 갱신하고 각각 통과 여부를 반환해 줘",
  },
  fr: {
    name: "Tampon de profondeur",
    meaning: "On stocke la profondeur par échantillon pour que les surfaces proches cachent les plus lointaines.",
    prompt: "En {target} efface la profondeur à chaque image et vérifie que le fragment proche reste visible.",
    task: "Avec une profondeur initiale de 1, teste [0.7,0.2,0.4] sur un pixel, écris uniquement les valeurs strictement inférieures et renvoie les booléens de réussite",
  },
  tags: "WebGL GLSL GPU Z-buffer rasterization rendering 3D",
  related: ['shader', 'deferred-rendering', 'draw-call'],
  demo: () => {
    let depth = 1
    return [0.7, 0.2, 0.4].map(candidate => {
      const passes = candidate < depth
      if (passes) depth = candidate
      return passes
    })
  },
  expected: [true, true, false],
} satisfies WordDefinition
