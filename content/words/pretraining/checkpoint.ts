import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Checkpoint",
    meaning: "Saved training state used to resume or evaluate a model.",
    prompt: "Our {target} checkpoints restore weights but training diverges. Audit optimizer, scheduler, random state and data cursor before accepting a checkpoint.",
    task: "required = [weights, optimizer, step, rng, cursor] · saved = [weights, optimizer, step]",
  },
  zh: {
    name: "检查点",
    meaning: "为恢复训练或评估模型保存的状态快照。",
    prompt: "{target} 读回权重后训练曲线变了。检查优化器、学习率调度器、随机状态和数据游标是否都存全了，缺项别当作完整检查点。",
    task: "required = [weights, optimizer, step, rng, cursor] · saved = [weights, optimizer, step]",
  },
  ja: {
    name: "チェックポイント",
    meaning: "再開や評価用に保存した学習状態です。",
    prompt: "{target} の保存時に最適化、学習率、乱数、データ位置の不足を検出してください。",
    task: "required = [weights, optimizer, step, rng, cursor] · saved = [weights, optimizer, step]",
  },
  es: {
    name: "Punto de control",
    meaning: "Estado guardado para reanudar o evaluar.",
    prompt: "Valida en {target} el optimizador, calendario, estado aleatorio y cursor antes de aceptar un punto de control.",
    task: "required = [weights, optimizer, step, rng, cursor] · saved = [weights, optimizer, step]",
  },
  ko: {
    name: "체크포인트",
    meaning: "재개나 평가를 위해 저장한 학습 상태예요.",
    prompt: "{target}에서 옵티마이저, 스케줄러, 난수, 데이터 위치가 저장됐는지 검사해 주세요.",
    task: "required = [weights, optimizer, step, rng, cursor] · saved = [weights, optimizer, step]",
  },
  fr: {
    name: "Point de contrôle",
    meaning: "État sauvegardé pour évaluer ou reprendre.",
    prompt: "Vérifie en {target} optimiseur, calendrier, état aléatoire et curseur avant de valider la sauvegarde.",
    task: "required = [weights, optimizer, step, rng, cursor] · saved = [weights, optimizer, step]",
  },
  tags: "llm python 预训练 大模型 save optimizer rng 检查点",
  related: ['validation-loss', 'perplexity', 'scaling-law'],
  demo: () => {
    const saved = ['weights','optimizer','step']
    return ['weights','optimizer','step','rng','cursor'].filter(key => !saved.includes(key))
  },
  expected: ['rng','cursor'],
} satisfies WordDefinition
