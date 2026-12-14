import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 3,
  order: 36,
  en: {
    name: "Floating-Point Tolerance",
    meaning: "Allow a small difference when comparing rounded numerical results.",
    prompt: "Our {target} decimal tests fail on 0.1 + 0.2. Use absolute and relative tolerances and verify that genuine differences still fail.",
    task: "Compare 0.1+0.2 with 0.3 in double precision and return [exact equality, equality within absolute tolerance 1e−12]",
  },
  zh: {
    name: "浮点容差",
    meaning: "比较数值计算结果时，允许一定范围的舍入误差。",
    prompt: "{target} 测试里 0.1 + 0.2 跟 0.3 比较失败。改用绝对和相对误差，补个确实差很多的反例防止放得太宽。",
    task: "用双精度比较 0.1+0.2 与 0.3，返回 [严格相等,绝对误差不超过 1e−12]",
  },
  ja: {
    name: "浮動小数点の許容誤差",
    meaning: "丸め誤差を含む数値の比較では小さな差を許容します。",
    prompt: "{target} の小数比較に絶対・相対許容差を使い実際の差も検出してください。",
    task: "倍精度で 0.1+0.2 と 0.3 を比較し、[完全一致,絶対誤差が 1e−12 以下] を返して",
  },
  es: {
    name: "Tolerancia de coma flotante",
    meaning: "Admite pequeñas diferencias al comparar resultados sujetos a redondeo.",
    prompt: "Usa tolerancias absolutas y relativas en {target} y conserva un caso que deba fallar.",
    task: "Compara 0.1+0.2 con 0.3 en doble precisión y devuelve [igualdad exacta,igualdad con tolerancia absoluta 1e−12]",
  },
  ko: {
    name: "부동소수점 허용 오차",
    meaning: "반올림 오차가 있는 계산 결과를 비교할 때 작은 차이를 허용합니다.",
    prompt: "{target} 소수 비교에 절대 및 상대 오차를 쓰고 실제 차이는 실패하는지 확인해 주세요.",
    task: "배정밀도로 0.1+0.2와 0.3을 비교하고 [완전 일치,절대 오차가 1e−12 이하]를 반환해 줘",
  },
  fr: {
    name: "Tolérance en virgule flottante",
    meaning: "On admet un petit écart pour comparer des résultats soumis aux arrondis.",
    prompt: "En {target} combine tolérances absolue et relative et teste un écart réel.",
    task: "Compare 0.1+0.2 à 0.3 en double précision et renvoie [égalité exacte,égalité à une tolérance absolue de 1e−12 près]",
  },
  tags: "JavaScript Python C++ IEEE754 epsilon rounding precision",
  related: ['bisection-method', 'newtons-method'],
  demo: () => {
    const sum = 0.1 + 0.2
    return [sum === 0.3, Math.abs(sum - 0.3) <= 1e-12]
  },
  expected: [false, true],
} satisfies WordDefinition
