import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 9,
  order: 48,
  en: {
    name: "Deferred Rendering",
    meaning: "Store visible surface data in a geometry buffer, then compute lighting in a separate pass.",
    prompt: "Separate geometry and lighting in the {target} renderer. Store base color and normals once and verify changing a light does not require rebuilding geometry.",
    task: "Simulate a lighting pass on G-buffer pairs [albedo,normal·light] of [[80,0.5],[40,−1],[90,1]]. Multiply albedo by the nonnegative part of the dot product",
  },
  zh: {
    name: "延迟渲染",
    meaning: "先把可见表面的信息写入几何缓冲区，再单独计算光照。",
    prompt: "{target} 渲染器把几何和光照拆成两遍。底色和法线先写入缓冲，改灯光时验证不用重建几何。",
    task: "几何缓冲区的 [底色强度,法线与光向量点积] 为 [[80,0.5],[40,−1],[90,1]]，模拟光照阶段，将底色强度乘以截断到非负的点积",
  },
  ja: {
    name: "ディファードレンダリング",
    meaning: "見える表面の情報をバッファに保存し、別のパスで照明を計算します。",
    prompt: "{target} で形状と照明を分け、色と法線を再利用してください。",
    task: "G バッファの [アルベド,法線と光の内積] が [[80,0.5],[40,−1],[90,1]] のとき、負の内積を 0 にしてアルベドと掛け、照明を計算して",
  },
  es: {
    name: "Renderizado diferido",
    meaning: "Guarda datos de superficies visibles y calcula la iluminación en otra pasada.",
    prompt: "Separa geometría e iluminación en {target} y reutiliza color y normales al cambiar la luz.",
    task: "En el G-buffer [albedo,normal·luz] con [[80,0.5],[40,−1],[90,1]], calcula la iluminación multiplicando el albedo por la parte no negativa del producto escalar",
  },
  ko: {
    name: "디퍼드 렌더링",
    meaning: "보이는 표면 정보를 버퍼에 저장한 뒤 별도 단계에서 조명을 계산합니다.",
    prompt: "{target}에서 지오메트리와 조명을 분리해 색상과 법선을 재사용해 주세요.",
    task: "G 버퍼 [알베도,법선과 빛의 내적]이 [[80,0.5],[40,−1],[90,1]]일 때 음수 내적을 0으로 바꾼 뒤 알베도에 곱해 조명을 계산해 줘",
  },
  fr: {
    name: "Rendu différé",
    meaning: "Les données des surfaces visibles sont stockées avant de calculer l’éclairage dans une passe séparée.",
    prompt: "En {target} sépare géométrie et éclairage et réutilise couleurs et normales.",
    task: "Dans le G-buffer [albédo,normale·lumière] de valeurs [[80,0.5],[40,−1],[90,1]], multiplie l’albédo par la partie positive ou nulle du produit scalaire",
  },
  tags: "G-buffer deferred shading GLSL Unity Unreal lighting GPU rendering",
  related: ['shader', 'depth-buffer', 'draw-call'],
  demo: () => {
    const buffer = [[80, 0.5], [40, -1], [90, 1]]
    return buffer.map(([albedo, dot]) => albedo * Math.max(0, dot))
  },
  expected: [40, 0, 90],
} satisfies WordDefinition
