import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Rejected Response",
    meaning: "The less preferred reply in a comparison, even if partly correct.",
    prompt: "In {target} keep the losing reply with its rejection reason. Separate factual errors from formatting errors so reviewers can audit the labels.",
    task: "format check · A = pass · B = fail → rejected",
  },
  zh: {
    name: "非优选回答",
    meaning: "成对比较中较不受偏好的回答，可能部分内容是正确的。",
    prompt: "用 {target} 把 rejected 和落选理由一起存下来。事实错误和格式不合格分开标，方便抽查标注。",
    task: "format check · A = pass · B = fail → rejected",
  },
  ja: {
    name: "選ばれなかった回答",
    meaning: "比較で選ばれなかった回答です。",
    prompt: "{target} で不採用理由を回答に添え、事実誤りと形式違反を分けてください。",
    task: "format check · A = pass · B = fail → rejected",
  },
  es: {
    name: "Respuesta no preferida",
    meaning: "Alternativa menos valorada del par.",
    prompt: "Guarda en {target} el motivo de rechazo y distingue errores de hechos y formato.",
    task: "format check · A = pass · B = fail → rejected",
  },
  ko: {
    name: "비선호 답변",
    meaning: "두 답 중 덜 선호된 답이에요.",
    prompt: "{target}로 탈락 이유를 저장하고 사실 오류와 형식 오류를 구분해 주세요.",
    task: "format check · A = pass · B = fail → rejected",
  },
  fr: {
    name: "Réponse écartée",
    meaning: "Réponse jugée moins bonne dans une paire.",
    prompt: "Conserve le motif du rejet en {target} et distingue erreurs factuelles et défauts de format.",
    task: "format check · A = pass · B = fail → rejected",
  },
  tags: "llm python 后训练 大模型 dispreferred loser negative 非优选",
  related: ['preference-pair', 'chosen-response', 'reward-model'],
  demo: () => {
    const entries = [{id:'A',valid:true},{id:'B',valid:false}]
    return entries.find(entry => !entry.valid)?.id
  },
  expected: 'B',
} satisfies WordDefinition
