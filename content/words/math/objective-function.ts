import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Objective Function",
    meaning: "A score to minimize or maximize when selecting a solution.",
    prompt: "Rank delivery options in {target} by cost plus a penalty per day late. Expose the penalty as a parameter and show when the cheapest route stops winning.",
    task: "min cost + 2 × delay · (cost,delay) = [(10,4),(14,1),(12,3)]",
  },
  zh: {
    name: "目标函数",
    meaning: "选择方案时希望最小化或最大化的评分函数。",
    prompt: "用 {target} 给配送方案排序，目标是运费加每天的延误罚金最小。把罚金做成参数，看看调到多少时最便宜的路线不再最优。",
    task: "min cost + 2 × delay · (cost,delay) = [(10,4),(14,1),(12,3)]",
  },
  ja: {
    name: "目的関数",
    meaning: "最小化や最大化を目指す評価値です。",
    prompt: "{target} で送料と遅延罰金の合計を最小化し、順位が変わる罰金を求めてください。",
    task: "min cost + 2 × delay · (cost,delay) = [(10,4),(14,1),(12,3)]",
  },
  es: {
    name: "Función objetivo",
    meaning: "Puntuación que se minimiza o maximiza.",
    prompt: "Ordena rutas en {target} por coste más penalización diaria y muestra cuándo cambia la mejor.",
    task: "min cost + 2 × delay · (cost,delay) = [(10,4),(14,1),(12,3)]",
  },
  ko: {
    name: "목적 함수",
    meaning: "최소화하거나 최대화할 점수예요.",
    prompt: "{target}로 운송비와 지연 벌금 합을 최소화하고 경로 순위가 바뀌는 값을 구해 주세요.",
    task: "min cost + 2 × delay · (cost,delay) = [(10,4),(14,1),(12,3)]",
  },
  fr: {
    name: "Fonction objectif",
    meaning: "Score à minimiser ou maximiser.",
    prompt: "Classe les trajets en {target} par coût et pénalité de retard et trouve le seuil de changement.",
    task: "min cost + 2 × delay · (cost,delay) = [(10,4),(14,1),(12,3)]",
  },
  tags: "minimize maximize optimization 最优化",
  related: ['variable', 'equation', 'constraint'],
  demo: () => {
    const plans = [[10,4],[14,1],[12,3]]
    return plans.map(([cost,delay]) => cost+2*delay)
  },
  expected: [18,16,18],
} satisfies WordDefinition
