import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Fine-Tuning",
    meaning: "Continue training a pretrained model on a target task or domain.",
    prompt: "For the {target} classifier, freeze the encoder except its last block. Train that block and the head, then verify frozen weights remain unchanged.",
    task: "layers = [embed, block1, block2, head] · train last 2",
  },
  zh: {
    name: "微调",
    meaning: "用目标任务或领域数据继续训练已有模型。",
    prompt: "{target} 分类模型这次只调编码器最后一块和分类头。冻结其他层，更新一次后对比权重，确认冻结参数没变。",
    task: "layers = [embed, block1, block2, head] · train last 2",
  },
  ja: {
    name: "微調整",
    meaning: "学習済みモデルを目的のタスクに合わせます。",
    prompt: "{target} の最終ブロックと分類層だけ更新し、固定部分が不変か確かめてください。",
    task: "layers = [embed, block1, block2, head] · train last 2",
  },
  es: {
    name: "Ajuste fino",
    meaning: "Continúa el entrenamiento sobre una tarea concreta.",
    prompt: "Actualiza en {target} solo el último bloque y el clasificador y verifica los pesos congelados.",
    task: "layers = [embed, block1, block2, head] · train last 2",
  },
  ko: {
    name: "미세조정",
    meaning: "기존 모델을 특정 작업에 맞춰 더 훈련해요.",
    prompt: "{target} 분류기의 마지막 블록과 헤드만 갱신하고 고정한 가중치를 확인해 주세요.",
    task: "layers = [embed, block1, block2, head] · train last 2",
  },
  fr: {
    name: "Ajustement fin",
    meaning: "Poursuit l’entraînement sur une tâche ciblée.",
    prompt: "En {target} ajuste seulement le dernier bloc et la tête puis vérifie les poids gelés.",
    task: "layers = [embed, block1, block2, head] · train last 2",
  },
  tags: "llm python 后训练 大模型 finetune transfer learning 冻结层 微调",
  related: ['sft', 'lora', 'peft'],
  demo: () => {
    const layers = ['embed','block1','block2','head']
    return layers.slice(-2)
  },
  expected: ['block2','head'],
} satisfies WordDefinition
