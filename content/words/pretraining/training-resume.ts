import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Training Resume",
    meaning: "Continue from a saved state at the next unfinished update.",
    prompt: "Interrupt a deterministic {target} run at step 30. Restore it and compare step 31 sample IDs, learning rate and loss against an uninterrupted run.",
    task: "step 30 · consumed 6 · IDs 1…9 · batch size 2 → next",
  },
  zh: {
    name: "断点续训",
    meaning: "恢复保存的状态，从下一次尚未完成的参数更新继续训练。",
    prompt: "把固定随机种子的 {target} 训练在第 30 步停掉。恢复后对照连续训练第 31 步的样本 ID、学习率和损失，确认没重读数据。",
    task: "step 30 · consumed 6 · IDs 1…9 · batch size 2 → next",
  },
  ja: {
    name: "学習再開",
    meaning: "保存状態から未完了の更新を続けます。",
    prompt: "{target} で 30 回目に中断し、再開後の 31 回目の ID、学習率、損失を連続実行と比較してください。",
    task: "step 30 · consumed 6 · IDs 1…9 · batch size 2 → next",
  },
  es: {
    name: "Reanudación del entrenamiento",
    meaning: "Retoma el entrenamiento desde el último estado.",
    prompt: "Interrumpe en el paso 30 en {target} y compara los ID, tasa y pérdida del 31 con una ejecución continua.",
    task: "step 30 · consumed 6 · IDs 1…9 · batch size 2 → next",
  },
  ko: {
    name: "훈련 재개",
    meaning: "저장된 상태에서 다음 갱신부터 이어가요.",
    prompt: "{target}에서 30회 후 중단했다가 재개해 31회의 ID, 학습률, 손실을 연속 실행과 비교해 주세요.",
    task: "step 30 · consumed 6 · IDs 1…9 · batch size 2 → next",
  },
  fr: {
    name: "Reprise d’entraînement",
    meaning: "Repart de l’état sauvegardé au prochain pas.",
    prompt: "Interromps à 30 en {target} puis compare les ID, le taux et la perte au pas 31 à une exécution continue.",
    task: "step 30 · consumed 6 · IDs 1…9 · batch size 2 → next",
  },
  tags: "llm python 预训练 大模型 restart recovery 断点续训",
  related: ['checkpoint', 'validation-loss', 'perplexity'],
  demo: () => {
    const saved = { step: 30, consumed: 6 }
    const ids = [1,2,3,4,5,6,7,8,9]
    return { step: saved.step+1, batch: ids.slice(saved.consumed, saved.consumed+2) }
  },
  expected: {step:31,batch:[7,8]},
} satisfies WordDefinition
