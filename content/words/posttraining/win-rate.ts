import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Win Rate",
    meaning: "Proportion of comparisons won under an explicit tie rule.",
    prompt: "Compute the {target} blind comparison report with ties worth half a win. Show raw wins, losses and ties alongside the rate for each task.",
    task: "[win, tie, win, loss] · tie = ½ → score / n",
  },
  zh: {
    name: "胜率",
    meaning: "按约定的平局处理规则计算的获胜比例。",
    prompt: "用 {target} 统计匿名对比评测，平局按半胜计。每个任务除了胜率，还要显示胜、负、平的原始数量。",
    task: "[win, tie, win, loss] · tie = ½ → score / n",
  },
  ja: {
    name: "勝率",
    meaning: "同点処理を決めて求める勝ちの割合です。",
    prompt: "{target} で同点を半勝とし、タスク別の勝敗数と勝率を出してください。",
    task: "[win, tie, win, loss] · tie = ½ → score / n",
  },
  es: {
    name: "Tasa de victorias",
    meaning: "Proporción de victorias según una regla de empates.",
    prompt: "En {target} cuenta empates como media victoria y muestra victorias, derrotas y empates por tarea.",
    task: "[win, tie, win, loss] · tie = ½ → score / n",
  },
  ko: {
    name: "승률",
    meaning: "무승부 규칙을 적용한 승리 비율이에요.",
    prompt: "{target}로 동점은 반승으로 계산하고 작업별 승무패와 승률을 표시해 주세요.",
    task: "[win, tie, win, loss] · tie = ½ → score / n",
  },
  fr: {
    name: "Taux de victoire",
    meaning: "Part des victoires selon une règle d’égalité.",
    prompt: "Compte une demi-victoire par égalité en {target} et affiche les résultats bruts par tâche.",
    task: "[win, tie, win, loss] · tie = ½ → score / n",
  },
  tags: "llm python 后训练 大模型 head to head tie 胜率",
  related: ['preference-pair', 'chosen-response', 'rejected-response'],
  demo: () => {
    const votes = ['win','tie','win','loss']
    return votes.reduce((sum,vote) => sum + (vote === 'win' ? 1 : vote === 'tie' ? 0.5 : 0),0) / votes.length
  },
  expected: 0.625,
} satisfies WordDefinition
