import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Self-Attention",
    meaning: "Each position combines values from its own sequence according to query-key scores.",
    prompt: "Check the {target} attention head against a manual weighted sum. Log normalized weights for the last query and confirm masked positions contribute nothing.",
    task: "attention = [0.25, 0.75] · V = [2, 6] → weighted sum",
  },
  zh: {
    name: "自注意力",
    meaning: "每个位置根据查询和键的匹配程度，汇总同一序列里的值。",
    prompt: "{target} 注意力头的输出对不上。打印最后一个查询的归一化权重，手算一次加权和，核对被遮住的位置贡献是否为零。",
    task: "attention = [0.25, 0.75] · V = [2, 6] → weighted sum",
  },
  ja: {
    name: "自己注意",
    meaning: "同じ系列の値をクエリとキーの一致度で重み付けします。",
    prompt: "{target} の最終クエリの重みを表示し、手計算の和とマスク部分の寄与を確認してください。",
    task: "attention = [0.25, 0.75] · V = [2, 6] → weighted sum",
  },
  es: {
    name: "Autoatención",
    meaning: "Combina valores de la misma secuencia según la afinidad entre consultas y claves.",
    prompt: "Contrasta la última consulta en {target} con una suma manual y verifica peso cero en las posiciones ocultas.",
    task: "attention = [0.25, 0.75] · V = [2, 6] → weighted sum",
  },
  ko: {
    name: "셀프 어텐션",
    meaning: "쿼리와 키의 유사도로 같은 시퀀스 값을 가중합해요.",
    prompt: "{target}의 마지막 쿼리 가중합을 손계산과 비교하고 가려진 위치의 기여가 없는지 확인해 주세요.",
    task: "attention = [0.25, 0.75] · V = [2, 6] → weighted sum",
  },
  fr: {
    name: "Auto-attention",
    meaning: "Combine les valeurs de la séquence selon les scores requête-clé.",
    prompt: "Compare la dernière requête en {target} à une somme manuelle et vérifie la contribution nulle des positions masquées.",
    task: "attention = [0.25, 0.75] · V = [2, 6] → weighted sum",
  },
  tags: "llm python 预训练 大模型 qkv query key value attention 自注意力",
  related: ['transformer', 'causal-mask', 'position-encoding'],
  demo: () => {
    const values = [2,6]
    const weights = [0.25,0.75]
    return values.reduce((sum,value,index) => sum + value * weights[index],0)
  },
  expected: 5,
} satisfies WordDefinition
