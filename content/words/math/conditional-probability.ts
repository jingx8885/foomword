import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 5,
  order: 24,
  en: {
    name: "Conditional Probability",
    meaning: "Restrict attention to cases where a condition holds, then measure how often another event occurs.",
    task: "Of 100 sessions, 40 were on mobile and 12 were mobile purchases. Estimate P(purchase | mobile)",
  },
  zh: {
    name: "条件概率",
    meaning: "只看满足条件的样本，再计算另一事件出现的比例。",
    task: "100 次访问中有 40 次来自手机，手机访问中有 12 次购买，估计 P(购买 | 手机)",
  },
  ja: {
    name: "条件付き確率",
    meaning: "条件を満たす場合に絞り、別の事象が起こる割合を調べます。",
    task: "アクセス 100 件中スマホは 40 件、そのうち 12 件が購入。P(購入 | スマホ) を推定して",
  },
  es: {
    name: "Probabilidad condicional",
    meaning: "Mide la frecuencia de un suceso entre los casos que cumplen una condición.",
    task: "De 100 sesiones, 40 fueron móviles y 12 de ellas acabaron en compra. Estima P(compra | móvil)",
  },
  ko: {
    name: "조건부 확률",
    meaning: "조건을 만족하는 경우 중 다른 사건이 발생하는 비율을 구합니다.",
    task: "방문 100건 중 모바일 방문이 40건이고 그중 구매가 12건이면 P(구매 | 모바일)을 추정해 줘",
  },
  fr: {
    name: "Probabilité conditionnelle",
    meaning: "On mesure la fréquence d’un événement parmi les cas qui respectent une condition.",
    task: "Sur 100 visites, 40 sont mobiles et 12 de ces visites mènent à un achat. Estime P(achat | mobile)",
  },
  tags: "Python R SQL statistics probability conversion funnel",
  related: ['expected-value', 'bayes-theorem'],
  demo: () => {
    const mobileVisits = 40
    const mobilePurchases = 12
    return mobilePurchases / mobileVisits
  },
  expected: 0.3,
} satisfies WordDefinition
