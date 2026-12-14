import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Conditional",
    meaning: "Chooses a path based on a true or false condition.",
    prompt: "Orders exactly at the free shipping threshold still pay. Fix the conditional in {target} and test the totals just below, at and above the cutoff.",
    task: "Charge 5 below 50 and zero otherwise for totals 49,50,51.",
  },
  zh: {
    name: "条件判断",
    meaning: "根据条件是否成立决定执行哪段逻辑。",
    prompt: "订单刚好满包邮门槛却还收运费。检查 {target} 里的条件判断，把差一点、刚好达标和超过门槛三种金额都测一遍。",
    task: "满 50 免运费，否则收 5，计算 49、50、51 的运费。",
  },
  ja: {
    name: "条件分岐",
    meaning: "条件の真偽で処理を選びます。",
    prompt: "送料無料の下限と同額でも送料が発生します。{target} の分岐を直し、境界の前後と同額を検証してください。",
    task: "50 未満は送料 5 として 49、50、51 を試します。",
  },
  es: {
    name: "Condicional",
    meaning: "Elige un camino según una condición.",
    prompt: "En {target} aún se cobra envío justo en el mínimo gratuito. Corrige la condición y prueba valores menores, iguales y mayores.",
    task: "Cobra 5 por debajo de 50. Prueba 49,50,51.",
  },
  ko: {
    name: "조건문",
    meaning: "조건의 참과 거짓에 따라 경로를 선택해요.",
    prompt: "무료 배송 기준액과 같아도 요금이 붙어요. {target} 조건문을 고치고 기준 직전과 일치, 초과를 테스트해 주세요.",
    task: "50 미만이면 5를 부과하고 49,50,51을 시험합니다.",
  },
  fr: {
    name: "Condition",
    meaning: "Choisit un traitement selon une condition.",
    prompt: "Les frais persistent au seuil de livraison gratuite. Corrige la condition en {target} et teste juste avant, au seuil et juste après.",
    task: "Facture 5 sous 50 et teste 49,50,51.",
  },
  tags: "if else switch condition branching 条件判断",
  related: ['function', 'loop', 'assignment'],
  effect: [
    "At 49 shipping costs {0}. At 50 and above it is free.",
    "49 元时运费 {0} 元，刚好 50 元就包邮。",
    "49 では送料 {0}、50 から無料。",
    "A 49 el envío cuesta {0}. Desde 50 es gratis.",
    "49는 배송비 {0}, 50부터 무료입니다.",
    "À 49 le port coûte {0}. Gratuit dès 50.",
  ],
  demo: () => {
    return [49,50,51].map(total => total >= 50 ? 0 : 5)
  },
  expected: [5,0,0],
} satisfies WordDefinition
