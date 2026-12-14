import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 7,
  order: 17,
  en: {
    name: "Greatest Common Divisor",
    meaning: "The largest positive integer that divides both numbers exactly can simplify a ratio.",
    task: "Use the Euclidean algorithm to reduce the 1920×1080 aspect ratio and return [width,height]",
  },
  zh: {
    name: "最大公约数",
    meaning: "能同时整除两个数的最大正整数，可以用来化简比例。",
    task: "用辗转相除法化简 1920×1080 的宽高比，返回 [宽,高]",
  },
  ja: {
    name: "最大公約数",
    meaning: "二つの数を割り切れる最大の正の整数で、比の約分に使えます。",
    task: "ユークリッドの互除法で 1920×1080 の縦横比を約分し、[幅,高さ] を返して",
  },
  es: {
    name: "Máximo común divisor",
    meaning: "Es el mayor entero positivo que divide exactamente a ambos números. Permite simplificar proporciones.",
    task: "Usa el algoritmo de Euclides para simplificar la relación de aspecto 1920×1080 y devuelve [ancho,alto]",
  },
  ko: {
    name: "최대공약수",
    meaning: "두 수를 모두 나누어떨어지게 하는 가장 큰 양의 정수로 비율을 간단히 만들 수 있습니다.",
    task: "유클리드 호제법으로 1920×1080의 화면 비율을 약분하고 [너비,높이]를 반환해 줘",
  },
  fr: {
    name: "Plus grand commun diviseur",
    meaning: "Le plus grand entier positif qui divise les deux nombres permet de simplifier un rapport.",
    task: "Réduis le format 1920×1080 par l’algorithme d’Euclide et renvoie [largeur,hauteur]",
  },
  tags: "GCD Python C++ Euclidean algorithm fraction ratio",
  related: ['modular-arithmetic', 'prime-number'],
  demo: () => {
    let width = 1920
    let height = 1080
    while (height !== 0) {
      const remainder = width % height
      width = height
      height = remainder
    }
    return [1920 / width, 1080 / width]
  },
  expected: [16, 9],
} satisfies WordDefinition
