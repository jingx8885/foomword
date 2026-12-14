import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Evaluation Benchmark",
    meaning: "Fixed tasks, scoring rules and inputs used to compare models consistently.",
    prompt: "Pin the {target} benchmark version, prompt template and decoding settings. Report macro accuracy across tasks with per-task counts so the largest task cannot dominate.",
    task: "task A = 8/10 · task B = 1/2 · macro average",
  },
  zh: {
    name: "评测基准",
    meaning: "用固定任务、输入和评分规则对不同模型进行一致比较。",
    prompt: "固定 {target} 评测集版本、提示模板和解码配置。各任务先单独算准确率再等权平均，附上每项样本数，避免大任务主导总分。",
    task: "task A = 8/10 · task B = 1/2 · macro average",
  },
  ja: {
    name: "評価ベンチマーク",
    meaning: "比較に使う固定の課題、入力、採点規則です。",
    prompt: "{target} で評価版と生成設定を固定し、タスク別件数と正解率のマクロ平均を報告してください。",
    task: "task A = 8/10 · task B = 1/2 · macro average",
  },
  es: {
    name: "Banco de evaluación",
    meaning: "Tareas, entradas y reglas fijas para comparar modelos.",
    prompt: "Fija versión y generación en {target}, muestra recuentos y promedia las precisiones por tarea con igual peso.",
    task: "task A = 8/10 · task B = 1/2 · macro average",
  },
  ko: {
    name: "평가 벤치마크",
    meaning: "모델을 비교하는 고정 과제와 입력, 채점 규칙이에요.",
    prompt: "{target}에서 평가 버전과 생성 설정을 고정하고 작업별 건수와 매크로 평균을 표시해 주세요.",
    task: "task A = 8/10 · task B = 1/2 · macro average",
  },
  fr: {
    name: "Banc d’évaluation",
    meaning: "Tâches et règles fixes pour comparer les modèles.",
    prompt: "Fige version et décodage en {target}, indique les effectifs et calcule la moyenne non pondérée des précisions par tâche.",
    task: "task A = 8/10 · task B = 1/2 · macro average",
  },
  tags: "llm python 后训练 大模型 benchmark metrics eval 基准评测",
  related: ['grpo', 'rollout', 'advantage'],
  demo: () => {
    const scores = [{correct:8,total:10},{correct:1,total:2}]
    return scores.reduce((sum,item) => sum+item.correct/item.total,0)/scores.length
  },
  expected: 0.65,
} satisfies WordDefinition
