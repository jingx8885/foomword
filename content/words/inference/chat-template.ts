import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Chat Template",
    meaning: "Serializes role-tagged messages in the format expected by the model.",
    prompt: "The model repeats the user’s question in our {target} chat service. Compare the rendered prompt with the training template and check for duplicate BOS or a missing assistant prefix.",
    task: "user = Hi · <role>text</role> + <assistant>",
  },
  zh: {
    name: "对话模板",
    meaning: "按模型约定的格式把不同角色的消息拼成输入。",
    prompt: "{target} 聊天服务里的模型总在复述用户问题。把实际输入和训练时的模板对齐，检查起始标记有没有重复、助手前缀有没有漏。",
    task: "user = Hi · <role>text</role> + <assistant>",
  },
  ja: {
    name: "チャットテンプレート",
    meaning: "役割付きメッセージをモデル用の形式に整えます。",
    prompt: "{target} で質問が繰り返されます。学習時の書式と照合し、BOS の重複とアシスタント開始記号の欠落を確認してください。",
    task: "user = Hi · <role>text</role> + <assistant>",
  },
  es: {
    name: "Plantilla de chat",
    meaning: "Formatea los mensajes por rol como espera el modelo.",
    prompt: "El chat en {target} repite la pregunta. Compara la plantilla con la de entrenamiento y revisa si se duplica BOS o falta el prefijo del asistente.",
    task: "user = Hi · <role>text</role> + <assistant>",
  },
  ko: {
    name: "채팅 템플릿",
    meaning: "역할별 메시지를 모델이 기대하는 형식으로 만들어요.",
    prompt: "{target} 채팅이 질문을 반복해요. 학습 템플릿과 비교해 BOS 중복과 어시스턴트 접두어 누락을 찾아 주세요.",
    task: "user = Hi · <role>text</role> + <assistant>",
  },
  fr: {
    name: "Gabarit de dialogue",
    meaning: "Formate les messages selon leur rôle pour le modèle.",
    prompt: "Le chat en {target} répète la question. Compare le rendu au gabarit d’entraînement et vérifie les BOS en double ou le préfixe assistant manquant.",
    task: "user = Hi · <role>text</role> + <assistant>",
  },
  tags: "llm python 推理引擎 大模型 role messages prompt bos eos system assistant 对话模板",
  related: ['model-weights', 'tokenizer', 'quantization'],
  demo: () => {
    const messages = [{ role: 'user', text: 'Hi' }]
    return messages.map(message => `<${message.role}>${message.text}</${message.role}>`).join('') + '<assistant>'
  },
  expected: '<user>Hi</user><assistant>',
} satisfies WordDefinition
