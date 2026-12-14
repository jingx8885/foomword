import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 10,
  order: 38,
  en: {
    name: "Quaternion",
    meaning: "A unit quaternion encodes a 3D rotation in four numbers and makes rotations easy to combine.",
    task: "Use the right-hand rule to encode a 90° rotation around +Z as a unit quaternion [x,y,z,w] with positive w, rounding to four decimals",
  },
  zh: {
    name: "四元数",
    meaning: "单位四元数用四个数表示三维旋转，便于组合多次旋转。",
    task: "按右手法则，将绕 +Z 轴的 90° 旋转转为 w 为正的单位四元数 [x,y,z,w]，各保留四位小数",
  },
  ja: {
    name: "クォータニオン",
    meaning: "単位クォータニオンは 3 次元の回転を 4 個の数で表し、回転の合成を簡単にします。",
    task: "右手の法則で +Z 軸周りの 90° 回転を w が正の単位クォータニオン [x,y,z,w] にし、小数第 4 位まで丸めて",
  },
  es: {
    name: "Cuaternión",
    meaning: "Un cuaternión unitario representa una rotación 3D con cuatro números y facilita combinar rotaciones.",
    task: "Con la regla de la mano derecha, expresa una rotación de 90° sobre +Z como cuaternión unitario [x,y,z,w] con w positiva y redondea a cuatro decimales",
  },
  ko: {
    name: "쿼터니언",
    meaning: "단위 쿼터니언은 3차원 회전을 네 수로 표현해 회전을 쉽게 합성합니다.",
    task: "오른손 법칙으로 +Z축 주위 90° 회전을 w가 양수인 단위 쿼터니언 [x,y,z,w]로 표현하고 소수점 넷째 자리까지 반올림해 줘",
  },
  fr: {
    name: "Quaternion",
    meaning: "Un quaternion unitaire exprime une rotation 3D en quatre nombres et permet de composer des rotations.",
    task: "Avec la règle de la main droite, exprime une rotation de 90° autour de +Z en quaternion unitaire [x,y,z,w] de w positif et arrondis à quatre décimales",
  },
  tags: "Unity C# Three.js Python SciPy rotation 3D graphics",
  related: ['skeletal-animation', 'affine-transformation'],
  demo: () => {
    const halfAngle = 90 * Math.PI / 180 / 2
    const imaginary = [0, 0, 1].map(axis => axis * Math.sin(halfAngle))
    return [...imaginary, Math.cos(halfAngle)].map(value => Number(value.toFixed(4)))
  },
  expected: [0, 0, 0.7071, 0.7071],
} satisfies WordDefinition
