import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 10,
  order: 26,
  en: {
    name: "Bayes’ Theorem",
    meaning: "Update the probability of a hypothesis when new evidence arrives.",
    prompt: "The forecast widget seems to confuse cloudy days with rainy days. Use Bayes’ theorem in {target} to derive the chance of rain given clouds and compare it with the observed fraction.",
    task: "P(rain)=0.25, P(cloud | rain)=0.8 and P(cloud)=0.5. Compute P(rain | cloud)",
  },
  zh: {
    name: "贝叶斯定理",
    meaning: "获得新证据后，利用先验概率和似然来更新假设成立的概率。",
    prompt: "天气卡片好像把“下雨时有云”和“有云时下雨”弄反了。用 {target} 按贝叶斯定理算出看到云以后下雨的概率，再和历史记录里的实际比例核对。",
    task: "已知 P(雨)=0.25、P(云 | 雨)=0.8、P(云)=0.5，求 P(雨 | 云)",
  },
  ja: {
    name: "ベイズの定理",
    meaning: "新しい証拠が得られたときに仮説の確率を更新します。",
    prompt: "天気表示で条件が逆かもしれません。{target} でベイズの定理から雲があるときの降雨確率を求め、過去の実測割合と照合してください。",
    task: "P(雨)=0.25、P(雲 | 雨)=0.8、P(雲)=0.5 のとき P(雨 | 雲) を求めて",
  },
  es: {
    name: "Teorema de Bayes",
    meaning: "Actualiza la probabilidad de una hipótesis al obtener nueva evidencia.",
    prompt: "El pronóstico parece invertir los sucesos. Aplica el teorema de Bayes en {target} para calcular la probabilidad de lluvia dadas las nubes y compárala con la frecuencia observada.",
    task: "Dados P(lluvia)=0.25, P(nubes | lluvia)=0.8 y P(nubes)=0.5, calcula P(lluvia | nubes)",
  },
  ko: {
    name: "베이즈 정리",
    meaning: "새로운 증거가 주어졌을 때 가설의 확률을 갱신합니다.",
    prompt: "날씨 위젯이 조건을 뒤집은 것 같아요. {target}로 베이즈 정리를 적용해 구름이 있을 때 비가 올 확률을 구하고 실제 관측 비율과 대조해 주세요.",
    task: "P(비)=0.25, P(구름 | 비)=0.8, P(구름)=0.5일 때 P(비 | 구름)을 구해 줘",
  },
  fr: {
    name: "Théorème de Bayes",
    meaning: "On actualise la probabilité d’une hypothèse à la lumière de nouveaux indices.",
    prompt: "Le widget météo semble inverser les conditions. Applique le théorème de Bayes en {target} pour obtenir la probabilité de pluie sachant qu’il y a des nuages et compare aux observations.",
    task: "Sachant que P(pluie)=0.25, P(nuages | pluie)=0.8 et P(nuages)=0.5, calcule P(pluie | nuages)",
  },
  tags: "Python R PyMC Bayesian inference posterior probability",
  related: ['conditional-probability', 'expected-value'],
  demo: () => {
    const prior = 0.25
    const likelihood = 0.8
    const evidence = 0.5
    return prior * likelihood / evidence
  },
  expected: 0.4,
} satisfies WordDefinition
