import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 7,
  order: 17,
  en: {
    name: "Greatest Common Divisor",
    meaning: "The largest positive integer that divides both numbers exactly can simplify a ratio.",
    prompt: "Our media filters list 1920×1080 and 1280×720 separately. Reduce width and height by their greatest common divisor in {target} so both share a 16∶9 filter without merging portrait clips.",
    task: "Use the Euclidean algorithm to reduce the 1920×1080 aspect ratio and return [width,height]",
  },
  zh: {
    name: "最大公约数",
    meaning: "能同时整除两个数的最大正整数，可以用来化简比例。",
    prompt: "素材库把 1920×1080 和 1280×720 分成了两组。用 {target} 求宽高的最大公约数，约成同一个 16∶9 标签，竖屏视频要单独分组。",
    task: "用辗转相除法化简 1920×1080 的宽高比，返回 [宽,高]",
  },
  ja: {
    name: "最大公約数",
    meaning: "二つの数を割り切れる最大の正の整数で、比の約分に使えます。",
    prompt: "素材一覧で解像度ごとにフィルターが分かれています。{target} で幅と高さを最大公約数で割り、横長の 16 対 9 をまとめ、縦長は別にしてください。",
    task: "ユークリッドの互除法で 1920×1080 の縦横比を約分し、[幅,高さ] を返して",
  },
  es: {
    name: "Máximo común divisor",
    meaning: "Es el mayor entero positivo que divide exactamente a ambos números. Permite simplificar proporciones.",
    prompt: "Los filtros separan 1920×1080 y 1280×720. Reduce las dimensiones por su máximo común divisor en {target} y agrupa ambos formatos panorámicos sin mezclar los verticales.",
    task: "Usa el algoritmo de Euclides para simplificar la relación de aspecto 1920×1080 y devuelve [ancho,alto]",
  },
  ko: {
    name: "최대공약수",
    meaning: "두 수를 모두 나누어떨어지게 하는 가장 큰 양의 정수로 비율을 간단히 만들 수 있습니다.",
    prompt: "미디어 필터가 1920×1080과 1280×720을 따로 보여 줘요. {target}로 너비와 높이를 최대공약수로 나눠 묶고 세로 영상은 구분해 주세요.",
    task: "유클리드 호제법으로 1920×1080의 화면 비율을 약분하고 [너비,높이]를 반환해 줘",
  },
  fr: {
    name: "Plus grand commun diviseur",
    meaning: "Le plus grand entier positif qui divise les deux nombres permet de simplifier un rapport.",
    prompt: "Les filtres séparent 1920×1080 et 1280×720. En {target}, simplifie les dimensions par leur PGCD pour regrouper ces formats sans inclure les vidéos verticales.",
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
