import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Probability",
    meaning: "A value from zero to one describing how likely an event is.",
    prompt: "Estimate checkout probability from unique sessions in {target}. Count each purchase session once and report missing data instead of zero for an empty cohort.",
    task: "conversions [1,0,0,1,0] → empirical probability",
  },
  zh: {
    name: "概率",
    meaning: "用 0 到 1 之间的数表示事件发生的可能性。",
    prompt: "用 {target} 按独立会话估计成交概率。一次会话下多单只算一次，空分组显示无数据，别记成零。",
    task: "conversions [1,0,0,1,0] → empirical probability",
  },
  ja: {
    name: "確率",
    meaning: "事象の起こりやすさを 0 から 1 で表します。",
    prompt: "{target} で購入をセッション単位で一度数え、空の群は欠測にしてください。",
    task: "conversions [1,0,0,1,0] → empirical probability",
  },
  es: {
    name: "Probabilidad",
    meaning: "Valor de cero a uno que expresa la posibilidad de un evento.",
    prompt: "Estima en {target} la compra por sesión única y marca grupos vacíos sin datos.",
    task: "conversions [1,0,0,1,0] → empirical probability",
  },
  ko: {
    name: "확률",
    meaning: "사건의 가능성을 0과 1 사이로 나타내요.",
    prompt: "{target}로 세션별 구매를 한 번만 세고 빈 집단은 결측으로 표시해 주세요.",
    task: "conversions [1,0,0,1,0] → empirical probability",
  },
  fr: {
    name: "Probabilité",
    meaning: "Valeur entre zéro et un indiquant la vraisemblance d’un événement.",
    prompt: "Estime en {target} les achats par session unique et marque les groupes vides sans données.",
    task: "conversions [1,0,0,1,0] → empirical probability",
  },
  tags: "chance frequency 概率",
  related: ['variable', 'equation', 'constraint'],
  demo: () => {
    const visits = [true,false,false,true,false]
    return visits.filter(Boolean).length/visits.length
  },
  expected: 0.4,
} satisfies WordDefinition
