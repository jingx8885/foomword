import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Supervised Fine-Tuning (SFT)",
    meaning: "Train a pretrained model to imitate labeled responses.",
    prompt: "Run an SFT smoke test in {target} on 32 reviewed chats. Compute loss only on assistant responses and compare held-out format compliance with the base model.",
    task: "NLL [3,2,0.6,0.2] · roles [U,U,A,A] → assistant mean",
  },
  zh: {
    name: "监督微调",
    meaning: "让预训练模型通过标注过的示范回答学习任务。",
    prompt: "用 {target} 先拿 32 条审核过的对话跑通 SFT。只在助手回答上算损失，用留出的样本和基座模型对比格式通过率。",
    task: "NLL [3,2,0.6,0.2] · roles [U,U,A,A] → assistant mean",
  },
  ja: {
    name: "教師あり微調整",
    meaning: "正解例を使って学習済みモデルを調整します。",
    prompt: "{target} で対話 32 件の助手回答だけを学習し、検証データの形式遵守率を元モデルと比較してください。",
    task: "NLL [3,2,0.6,0.2] · roles [U,U,A,A] → assistant mean",
  },
  es: {
    name: "Ajuste supervisado",
    meaning: "Adapta un modelo con respuestas etiquetadas.",
    prompt: "Prueba SFT en {target} con 32 diálogos y pérdida solo del asistente. Compara formato con el modelo base.",
    task: "NLL [3,2,0.6,0.2] · roles [U,U,A,A] → assistant mean",
  },
  ko: {
    name: "지도 미세조정",
    meaning: "라벨이 있는 답변으로 사전 학습 모델을 조정해요.",
    prompt: "{target}에서 대화 32건으로 답변만 학습하고 형식 준수율을 원본과 비교해 주세요.",
    task: "NLL [3,2,0.6,0.2] · roles [U,U,A,A] → assistant mean",
  },
  fr: {
    name: "Ajustement supervisé",
    meaning: "Adapte le modèle préentraîné aux réponses annotées.",
    prompt: "Teste SFT sur 32 dialogues en {target}, avec perte sur les réponses seules. Compare le format au modèle initial.",
    task: "NLL [3,2,0.6,0.2] · roles [U,U,A,A] → assistant mean",
  },
  tags: "llm python 后训练 大模型 supervised fine tuning sft trainer 监督微调",
  related: ['fine-tuning', 'lora', 'peft'],
  demo: () => {
    const nll = [3,2,0.6,0.2]
    const replies = nll.slice(2)
    return replies.reduce((sum,value) => sum + value,0) / replies.length
  },
  expected: 0.4,
} satisfies WordDefinition
