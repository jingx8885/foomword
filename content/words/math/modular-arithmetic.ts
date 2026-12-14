import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 6,
  order: 16,
  en: {
    name: "Modular Arithmetic",
    meaning: "Work with remainders to wrap values around a cycle such as a clock or a carousel.",
    prompt: "Swiping back from the first slide leaves a blank screen. Fix the {target} carousel’s index wraparound with modular arithmetic and cover negative jumps larger than one full turn.",
    task: "Wrap zero-based carousel indices [−1,5,12] into the range 0 through 4",
  },
  zh: {
    name: "模运算",
    meaning: "利用除法余数，让数值在时钟或轮播图等周期内循环。",
    prompt: "轮播图从第一张往回滑会白屏。在 {target} 里用模运算修正循环下标，向前倒退超过一整圈也得落到正确的图片上。",
    task: "将轮播图下标 [−1,5,12] 循环映射到 0 至 4",
  },
  ja: {
    name: "合同算術",
    meaning: "余りを使って時計やカルーセルのように範囲内で値を循環させます。",
    prompt: "先頭から前に戻ると空白になります。{target} のカルーセルの添字を剰余演算で循環させ、1 周を超えて逆に移動する場合もテストしてください。",
    task: "カルーセルの添字 [−1,5,12] を 0 から 4 の範囲に循環させて",
  },
  es: {
    name: "Aritmética modular",
    meaning: "Usa restos para que los valores se repitan en ciclos como un reloj o un carrusel.",
    prompt: "Al retroceder desde la primera diapositiva queda la pantalla en blanco. Usa aritmética modular en el carrusel en {target} y cubre saltos negativos de más de una vuelta.",
    task: "Ajusta los índices [−1,5,12] de un carrusel al intervalo circular del 0 al 4",
  },
  ko: {
    name: "모듈러 연산",
    meaning: "나머지를 활용해 시계나 캐러셀처럼 값을 일정 범위에서 순환시킵니다.",
    prompt: "첫 슬라이드에서 뒤로 넘기면 빈 화면이 나와요. {target} 캐러셀의 인덱스를 모듈러 연산으로 순환시키고 한 바퀴 넘게 뒤로 가는 경우도 테스트해 주세요.",
    task: "캐러셀 인덱스 [−1,5,12]를 0부터 4까지의 범위에서 순환하도록 변환해 줘",
  },
  fr: {
    name: "Arithmétique modulaire",
    meaning: "Les restes permettent de parcourir un cycle comme un cadran ou un carrousel.",
    prompt: "Revenir avant la première diapositive donne un écran blanc. Corrige l’indice du carrousel en {target} avec l’arithmétique modulaire et teste un recul de plus d’un tour.",
    task: "Ramène les indices [−1,5,12] d’un carrousel dans la plage cyclique de 0 à 4",
  },
  tags: "JavaScript Python modulo remainder wrap number theory",
  related: ['greatest-common-divisor', 'prime-number'],
  demo: () => [-1, 5, 12].map(index => ((index % 5) + 5) % 5),
  expected: [4, 0, 2],
} satisfies WordDefinition
