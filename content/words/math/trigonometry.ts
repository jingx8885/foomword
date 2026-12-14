import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 9,
  order: 43,
  en: {
    name: "Trigonometry",
    meaning: "Use angles and ratios such as sine and cosine to relate directions and distances.",
    prompt: "The {target} dial points the wrong way. Convert degrees to radians before computing sine and cosine and test the four cardinal angles.",
    task: "In a y-up plane, turn a length of 10 at 30° counterclockwise from +X into [x,y], rounded to two decimals",
  },
  zh: {
    name: "三角函数",
    meaning: "通过正弦、余弦等函数把角度与距离联系起来。",
    prompt: "{target} 仪表指针方向不对。角度先换弧度再算正弦余弦，用四个正方向核对端点坐标。",
    task: "在 y 轴向上的平面中，长度为 10 的向量从 +X 轴逆时针旋转 30°，返回 [x,y] 并保留两位小数",
  },
  ja: {
    name: "三角法",
    meaning: "角度と正弦・余弦などの比で方向と距離を結びつけます。",
    prompt: "{target} の角度をラジアンに直し、上下左右で針の座標を検証してください。",
    task: "y 軸が上向きの平面で +X 軸から反時計回りに 30°、長さ 10 のベクトルを [x,y] にし、小数第 2 位まで丸めて",
  },
  es: {
    name: "Trigonometría",
    meaning: "Relaciona direcciones y distancias mediante ángulos y razones como el seno y el coseno.",
    prompt: "En {target} pasa grados a radianes y verifica los extremos en los cuatro puntos cardinales.",
    task: "Con el eje y hacia arriba, convierte un vector de longitud 10 a 30° en sentido antihorario desde +X en [x,y] y redondea a dos decimales",
  },
  ko: {
    name: "삼각법",
    meaning: "각도와 사인, 코사인 같은 비율로 방향과 거리를 연결합니다.",
    prompt: "{target} 각도를 라디안으로 바꾸고 네 방향의 바늘 끝 위치를 확인해 주세요.",
    task: "y축이 위인 평면에서 +X축 기준 반시계 방향 30°, 길이 10인 벡터를 [x,y]로 바꿔 소수점 둘째 자리까지 반올림해 줘",
  },
  fr: {
    name: "Trigonométrie",
    meaning: "Les angles et les rapports comme le sinus et le cosinus relient directions et distances.",
    prompt: "En {target} convertis les degrés en radians et teste les quatre directions du cadran.",
    task: "Avec y vers le haut, donne les coordonnées [x,y] d’un vecteur de longueur 10 à 30° dans le sens antihoraire depuis +X, à deux décimales",
  },
  tags: "JavaScript Python GLSL sin cos radians geometry polar coordinates",
  related: ['cross-product', 'dot-product'],
  demo: () => {
    const angle = 30 * Math.PI / 180
    return [Math.cos(angle), Math.sin(angle)].map(component => Number((10 * component).toFixed(2)))
  },
  expected: [8.66, 5],
} satisfies WordDefinition
