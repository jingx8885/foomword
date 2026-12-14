import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Loss Mask",
    meaning: "Selects token positions that contribute to the training loss.",
    prompt: "The {target} model learned to echo the system prompt. Mask system, user and padding labels with −100 and print supervised tokens for a two-turn chat.",
    task: "IDs [11,12,21,22,0] · roles [U,U,A,A,PAD] · ignore = −100",
  },
  zh: {
    name: "损失掩码",
    meaning: "标记序列里哪些位置需要参与损失计算。",
    prompt: "{target} 模型学会了复述系统提示词。把系统、用户和填充位置的标签设为 −100，拿两轮对话打印真正算损失的词元。",
    task: "IDs [11,12,21,22,0] · roles [U,U,A,A,PAD] · ignore = −100",
  },
  ja: {
    name: "損失マスク",
    meaning: "損失に含める位置を指定します。",
    prompt: "{target} でシステム、ユーザー、余白を −100 にし、2 往復の教師対象を表示してください。",
    task: "IDs [11,12,21,22,0] · roles [U,U,A,A,PAD] · ignore = −100",
  },
  es: {
    name: "Máscara de pérdida",
    meaning: "Selecciona posiciones que aportan a la pérdida.",
    prompt: "En {target} marca sistema, usuario y relleno con −100 y muestra los tokens supervisados de dos turnos.",
    task: "IDs [11,12,21,22,0] · roles [U,U,A,A,PAD] · ignore = −100",
  },
  ko: {
    name: "손실 마스크",
    meaning: "손실에 반영할 토큰 위치를 지정해요.",
    prompt: "{target}에서 시스템, 사용자, 패딩에 −100을 쓰고 두 턴의 학습 대상 토큰을 출력해 주세요.",
    task: "IDs [11,12,21,22,0] · roles [U,U,A,A,PAD] · ignore = −100",
  },
  fr: {
    name: "Masque de perte",
    meaning: "Choisit les positions qui contribuent à la perte.",
    prompt: "Masque système, utilisateur et remplissage par −100 en {target} et affiche les tokens supervisés sur deux tours.",
    task: "IDs [11,12,21,22,0] · roles [U,U,A,A,PAD] · ignore = −100",
  },
  tags: "llm python 后训练 大模型 ignore index assistant only -100 掩码",
  related: ['instruction-tuning', 'instruction-dataset', 'response-format'],
  demo: () => {
    const ids = [11,12,21,22,0]
    const roles = ['user','user','assistant','assistant','pad']
    return ids.map((id,index) => roles[index] === 'assistant' ? id : -100)
  },
  expected: [-100,-100,21,22,-100],
} satisfies WordDefinition
