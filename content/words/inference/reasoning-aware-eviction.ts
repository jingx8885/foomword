import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: 'Reasoning-Aware Prefix-Cache Eviction',
    meaning: 'A proposed policy that gives lower priority to cached tokens a later prompt is unlikely to repeat. Removing reasoning can break the prefix even when the answer stays the same.',
    prompt: 'In {target}, simulate a chat template that strips {input} reasoning tokens on a new turn. Compare retention priorities with LRU and check what happens when a tool call preserves the entire history.',
    task: 'Cached sequence [user, R1, R2, answer]. Drop the last {input} reasoning tokens, keep the answer and append a new question. Count the cached tokens after the first mismatch, including that mismatch.',
  },
  zh: {
    name: '推理感知的前缀缓存淘汰',
    meaning: '一种提案，建议优先淘汰后续输入不太可能重复的缓存。即使答案原样保留，只要模板删掉了前面的推理内容，共同前缀就可能在此中断。',
    prompt: '用 {target} 模拟聊天模板在新一轮删掉 {input} 个推理词元的情况。对比这种策略和最近最少使用策略的保留顺序，再测试工具调用保留全部历史时的结果。',
    task: '缓存顺序为 [用户, R1, R2, 答案]。删掉末尾 {input} 个推理词元，保留答案，再追加新问题。从第一个不同的位置算起，有多少个旧词元要降低优先级？',
  },
  ja: {
    name: '推論過程を考慮したプレフィックスキャッシュの追い出し',
    meaning: '次の入力に再登場しにくいキャッシュの優先度を下げる提案です。回答を残しても、その前の推論を消すと先頭からの一致が途切れます。',
    prompt: '{target} で新しいターンに推論の末尾 {input} トークンを削るテンプレートを模擬し、LRU と保持順を比較してください。ツール呼び出しで全履歴が残る場合も確認してください。',
    task: '[ユーザー, R1, R2, 回答] の推論の末尾 {input} トークンを除き、回答を残して質問を追加します。最初の不一致から何トークンの優先度を下げますか？',
  },
  es: {
    name: 'Desalojo de prefijos según el razonamiento',
    meaning: 'Propuesta para bajar la prioridad de lo que probablemente no se repita en la siguiente entrada. Borrar el razonamiento rompe el prefijo aunque se conserve la respuesta.',
    prompt: 'En {target}, simula una plantilla que quita los últimos {input} tokens de razonamiento al cambiar de turno. Compara el orden de retención con LRU y prueba una llamada a herramienta que conserve el historial.',
    task: 'En [usuario, R1, R2, respuesta], quita los últimos {input} tokens de razonamiento y añade una pregunta tras la respuesta. ¿Cuántos tokens anteriores pierden prioridad desde la primera diferencia inclusive?',
  },
  ko: {
    name: '추론 과정을 고려한 접두어 캐시 축출',
    meaning: '다음 입력에서 반복될 가능성이 낮은 캐시의 우선순위를 낮추자는 제안이에요. 답변을 유지해도 앞의 추론을 지우면 공통 접두어가 끊겨요.',
    prompt: '{target}로 새 턴에서 추론 토큰을 뒤에서 {input}개 지우는 템플릿을 모의 실행하세요. LRU와 보관 순서를 비교하고 도구 호출로 전체 기록이 유지될 때도 확인하세요.',
    task: '[사용자, R1, R2, 답변]에서 마지막 추론 토큰 {input}개를 지우고 답변 뒤에 새 질문을 붙여요. 처음 달라지는 위치부터 기존 토큰 몇 개의 우선순위를 낮출까요?',
  },
  fr: {
    name: 'Éviction des préfixes selon le raisonnement',
    meaning: 'Cette proposition réduit la priorité du contenu qui risque de disparaître au tour suivant. Retirer le raisonnement interrompt le préfixe commun même si la réponse reste identique.',
    prompt: 'En {target}, simule un gabarit qui retire les {input} derniers tokens de raisonnement au prochain tour. Compare les priorités avec LRU et teste un appel d’outil qui garde tout l’historique.',
    task: 'Dans [utilisateur, R1, R2, réponse], retire les {input} derniers tokens de raisonnement et ajoute une question après la réponse. Combien d’anciens tokens perdent en priorité dès la première différence incluse ?',
  },
  tags: 'python llm vllm reasoning aware eviction lru cache chat template 推理引擎 大模型 推理感知 前缀缓存淘汰',
  related: ['chat-template', 'prefix-caching', 'prefix-snapshot'],
  trial: { variable: 'Dropped tokens', initial: 2, alternatives: { 0: 0, 1: 2 } },
  demo: (dropped = 2) => {
    const reasoning = ['R1', 'R2']
    const cached = ['user', ...reasoning, 'answer']
    const kept = reasoning.slice(0, reasoning.length - dropped)
    const next = ['user', ...kept, 'answer', 'question']
    const mismatch = cached.findIndex((token, index) => token !== next[index])
    return mismatch < 0 ? 0 : cached.length - mismatch
  },
  expected: 3,
  effect: [
    'Lower priority for {value} cached tokens. Once context differs, even the same answer needs fresh computation.',
    '降低 {value} 个缓存词元的优先级。只要前文变了，即使答案文字相同也需要重新计算。',
    '{value} トークンの優先度を下げます。前の文脈が変わると、同じ回答でも再計算が必要です。',
    'Pierden prioridad {value} tokens. Si cambia el contexto previo, hay que recalcular incluso la misma respuesta.',
    '토큰 {value}개의 우선순위를 낮춰요. 앞선 문맥이 바뀌면 같은 답변도 다시 계산해야 해요.',
    'On réduit la priorité de {value} tokens. Dès que le contexte change, même une réponse identique doit être recalculée.',
  ],
} satisfies WordDefinition
