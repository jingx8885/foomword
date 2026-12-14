import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 4,
  order: 34,
  en: {
    name: "Texture Atlas",
    meaning: "Pack multiple images in one texture so objects can share a texture binding.",
    prompt: "Our {target} atlas clips icons on the right. Convert each pixel rectangle to normalized UV bounds using the atlas width and height separately.",
    task: "Normalize the pixel rectangle [left,top,width,height]=[32,16,32,16] for a 128×64 atlas, keeping the same format",
  },
  zh: {
    name: "纹理图集",
    meaning: "把多张图片打包进同一张纹理，便于多个物体共用一次纹理绑定。",
    prompt: "{target} 图集右边的图标被裁了。按图集宽高分别归一化像素矩形，核对每个图标的 UV 边界。",
    task: "将 128×64 图集的像素矩形 [左,上,宽,高]=[32,16,32,16] 归一化，保持格式",
  },
  ja: {
    name: "テクスチャアトラス",
    meaning: "複数の画像を 1 枚のテクスチャに詰め込み、複数の物体で共有します。",
    prompt: "{target} の図集で幅と高さを別々に使って UV 境界を直してください。",
    task: "128×64 のアトラス内の矩形 [左,上,幅,高さ]=[32,16,32,16] を同じ形式で正規化して",
  },
  es: {
    name: "Atlas de texturas",
    meaning: "Empaqueta varias imágenes en una textura para que los objetos compartan la misma vinculación.",
    prompt: "Corrige en {target} los límites UV del atlas normalizando por ancho y alto por separado.",
    task: "Normaliza el rectángulo en píxeles [izquierda,arriba,ancho,alto]=[32,16,32,16] en un atlas de 128×64 sin cambiar el formato",
  },
  ko: {
    name: "텍스처 아틀라스",
    meaning: "여러 이미지를 텍스처 한 장에 넣어 객체들이 같은 텍스처 바인딩을 공유하게 합니다.",
    prompt: "{target} 아틀라스 너비와 높이를 따로 적용해 UV 경계를 고쳐 주세요.",
    task: "128×64 아틀라스의 픽셀 사각형 [왼쪽,위,너비,높이]=[32,16,32,16]을 같은 형식으로 정규화해 줘",
  },
  fr: {
    name: "Atlas de textures",
    meaning: "On réunit plusieurs images dans une seule texture pour que les objets partagent la même liaison.",
    prompt: "En {target} normalise séparément largeur et hauteur pour corriger les UV de l’atlas.",
    task: "Normalise le rectangle en pixels [gauche,haut,largeur,hauteur]=[32,16,32,16] dans un atlas de 128×64 en gardant le format",
  },
  tags: "Unity Godot SpriteAtlas UV WebGL GPU packing 2D",
  related: ['sprite-sheet', 'sprite-animation', 'uv-mapping'],
  demo: () => [32 / 128, 16 / 64, 32 / 128, 16 / 64],
  expected: [0.25, 0.25, 0.25, 0.25],
} satisfies WordDefinition
