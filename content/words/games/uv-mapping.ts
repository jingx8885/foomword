import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 9,
  order: 29,
  en: {
    name: "UV Mapping",
    meaning: "Texture coordinates tell the renderer which part of an image belongs on a surface.",
    prompt: "The {target} texture picker samples vertically flipped pixels. Convert UV to pixel coordinates using a top-left origin and test a nonsquare texture.",
    task: "Convert UV (0.25,0.5) to a zero-based texel in a 256×128 texture with a top-left origin",
  },
  zh: {
    name: "UV 映射",
    meaning: "用纹理坐标指定图像的哪一部分贴到模型表面。",
    prompt: "{target} 纹理取色器上下颠倒。按左上角原点把 UV 换成像素坐标，用非正方形纹理检查宽高没用反。",
    task: "纹理大小 256×128，原点在左上角，把 UV (0.25,0.5) 转成从 0 开始的纹素坐标",
  },
  ja: {
    name: "UVマッピング",
    meaning: "テクスチャ座標で、画像のどこを表面のどの部分に貼るかを指定します。",
    prompt: "{target} で左上原点の UV を画素に変換し長方形で試してください。",
    task: "左上原点の 256×128 のテクスチャで UV (0.25,0.5) を 0 始まりのテクセル座標に変換して",
  },
  es: {
    name: "Mapeado UV",
    meaning: "Las coordenadas de textura indican qué zona de la imagen corresponde a cada parte de la superficie.",
    prompt: "En {target} usa el origen superior izquierdo para UV y prueba una textura rectangular.",
    task: "Convierte UV (0.25,0.5) en coordenadas de téxel desde 0 en una textura de 256×128 con origen superior izquierdo",
  },
  ko: {
    name: "UV 매핑",
    meaning: "텍스처 좌표로 이미지의 어느 부분을 표면의 어디에 붙일지 지정합니다.",
    prompt: "{target} UV를 좌상단 원점 픽셀로 바꾸고 직사각형 텍스처로 확인해 주세요.",
    task: "왼쪽 위가 원점인 256×128 텍스처에서 UV (0.25,0.5)를 0부터 시작하는 텍셀 좌표로 변환해 줘",
  },
  fr: {
    name: "Placage UV",
    meaning: "Les coordonnées de texture indiquent quelle zone de l’image appliquer à la surface.",
    prompt: "En {target} convertis les UV depuis le coin supérieur gauche sur une texture non carrée.",
    task: "Convertis UV (0.25,0.5) en coordonnées de texel à partir de 0 pour une texture de 256×128 d’origine en haut à gauche",
  },
  tags: "GLSL Blender WebGL Three.js Unity texture coordinates",
  related: ['sprite-sheet', 'sprite-animation', 'texture-atlas'],
  demo: () => [Math.floor(0.25 * 256), Math.floor(0.5 * 128)],
  expected: [64, 64],
} satisfies WordDefinition
