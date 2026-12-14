import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Causal Mask",
    meaning: "Prevents a position from attending to future tokens.",
    prompt: "Add a leakage test to our {target} decoder. Change the last token with dropout off and assert that earlier logits stay identical within tolerance.",
    task: "length = 3 · allowed(query, key) = 1 if key ≤ query else 0",
  },
  zh: {
    name: "因果掩码",
    meaning: "禁止当前位置在计算注意力时看到未来词元。",
    prompt: "给 {target} 解码器加个防偷看测试。关闭 dropout，只改最后一个词元，检查前面位置的 logits 是否在误差范围内保持不变。",
    task: "length = 3 · allowed(query, key) = 1 if key ≤ query else 0",
  },
  ja: {
    name: "因果マスク",
    meaning: "未来のトークンへの注意を遮ります。",
    prompt: "{target} で dropout を切り、末尾だけ変更して過去のロジットが許容誤差内で不変か確認してください。",
    task: "length = 3 · allowed(query, key) = 1 if key ≤ query else 0",
  },
  es: {
    name: "Máscara causal",
    meaning: "Impide atender a tokens futuros.",
    prompt: "Desactiva dropout en {target}, cambia el último token y verifica que no cambien los logits anteriores.",
    task: "length = 3 · allowed(query, key) = 1 if key ≤ query else 0",
  },
  ko: {
    name: "인과 마스크",
    meaning: "미래 토큰을 참조하지 못하게 해요.",
    prompt: "{target}에서 드롭아웃을 끄고 마지막 토큰만 바꿔 앞선 로짓이 유지되는지 확인해 주세요.",
    task: "length = 3 · allowed(query, key) = 1 if key ≤ query else 0",
  },
  fr: {
    name: "Masque causal",
    meaning: "Interdit l’accès aux tokens futurs.",
    prompt: "Désactive le dropout en {target}, change le dernier token et vérifie la stabilité des logits précédents.",
    task: "length = 3 · allowed(query, key) = 1 if key ≤ query else 0",
  },
  tags: "llm python 预训练 大模型 triangular future attention mask 因果掩码",
  related: ['transformer', 'self-attention', 'position-encoding'],
  demo: () => {
    return [0,1,2].map(row => [0,1,2].map(column => Number(column <= row)))
  },
  expected: [[1,0,0],[1,1,0],[1,1,1]],
} satisfies WordDefinition
