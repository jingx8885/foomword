import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: 'Prefix Snapshot',
    meaning: 'A point in a cached prompt where every required layer can resume. Attention keys and values alone may be insufficient if a recurrent layer lost its state.',
    prompt: 'In {target}, find the furthest reusable boundary for a hybrid model with {input} matching tokens. Check attention coverage and exact recurrent states. Test a missing state and a partial match.',
    task: 'Attention covers tokens 1–12. Mamba states exist at 4 and 12. How many of the {input} matching tokens can we skip?',
  },
  zh: {
    name: '前缀快照',
    meaning: '在一段缓存好的输入中，所有必需的层都能接着计算的位置。即使注意力层的键和值还在，循环层缺了对应状态，也可能要重算。',
    prompt: '用 {target} 为混合模型找出匹配的 {input} 个词元中最远的可恢复位置。核对注意力缓存覆盖范围和循环状态的准确位置，测试状态缺失和部分匹配。',
    task: '注意力缓存覆盖第 1 到 12 个词元，Mamba 只在第 4 和第 12 个词元后留有状态。开头有 {input} 个词元相同，能跳过几个？',
  },
  ja: {
    name: 'プレフィックスのスナップショット',
    meaning: '必要なすべての層が計算を再開できる入力の区切りです。注意機構の KV が残っていても、再帰層の状態が欠けると再計算が必要になります。',
    prompt: '{target} で、先頭の {input} トークンが一致するハイブリッドモデルの最も先の再開点を求めてください。KV の範囲と再帰状態の位置を確認し、状態の欠落と部分一致をテストしてください。',
    task: 'KV は 1〜12、Mamba の状態は 4 と 12 の直後にあります。先頭の {input} トークンが一致するとき、何トークン省略できますか？',
  },
  es: {
    name: 'Instantánea de prefijo',
    meaning: 'Punto del prefijo en el que todas las capas necesarias pueden reanudar el cálculo. Aunque queden las claves y valores de atención, puede faltar el estado recurrente.',
    prompt: 'Busca en {target} el último punto recuperable de un modelo híbrido con {input} tokens comunes. Comprueba la cobertura KV y la posición del estado recurrente. Prueba estados ausentes y coincidencias parciales.',
    task: 'KV cubre del token 1 al 12. Solo hay estados de Mamba tras el 4 y el 12. Si coinciden los primeros {input} tokens, ¿cuántos se pueden omitir?',
  },
  ko: {
    name: '접두어 스냅샷',
    meaning: '필요한 모든 층이 계산을 이어 갈 수 있는 접두어의 지점이에요. 어텐션 KV가 남아 있어도 순환층 상태가 없으면 다시 계산해야 할 수 있어요.',
    prompt: '{target}로 하이브리드 모델의 공통 접두어 {input}개 토큰 중 가장 먼 재개 지점을 찾으세요. KV 범위와 순환 상태 위치를 확인하고 상태 누락과 부분 일치를 테스트하세요.',
    task: 'KV는 1~12번 토큰을 덮고 Mamba 상태는 4번과 12번 직후에만 있어요. 앞의 {input}개 토큰이 같다면 몇 개를 건너뛸 수 있을까요?',
  },
  fr: {
    name: 'Instantané de préfixe',
    meaning: 'Point du préfixe où toutes les couches nécessaires peuvent reprendre le calcul. Même si les clés et valeurs de l’attention sont disponibles, l’état récurrent peut manquer.',
    prompt: 'En {target}, trouve le dernier point de reprise pour un modèle hybride avec {input} tokens communs. Vérifie la couverture KV et la position des états récurrents. Teste les états manquants et les correspondances partielles.',
    task: 'Le cache KV couvre les tokens 1 à 12. Mamba ne conserve un état qu’après 4 et 12. Si les {input} premiers tokens correspondent, combien peut-on sauter ?',
  },
  tags: 'python llm vllm hybrid mamba kv cache snapshot prefix caching 推理引擎 大模型 混合模型 前缀快照',
  related: ['prefix-caching', 'kv-cache', 'reasoning-aware-eviction'],
  trial: { variable: 'Matching tokens', initial: 8, alternatives: { 3: 0, 12: 12 } },
  demo: (matched = 8) => {
    const attentionThrough = 12
    const states = [4, 12]
    const usable = states.filter(position => position <= matched && position <= attentionThrough)
    return Math.max(0, ...usable)
  },
  expected: 4,
  effect: [
    'Skip {value} tokens. A state beyond the match belongs to a different continuation. Zero means starting over.',
    '可跳过 {value} 个词元。超过共同前缀的状态已经混入了不同的内容，不能借用。结果为 0 就要从头算。',
    '{value} トークンを省略できます。一致範囲を超えた状態は別の続きに属します。0 なら最初から計算します。',
    'Se omiten {value} tokens. Los estados posteriores al prefijo común pertenecen a otra continuación. Cero implica empezar de nuevo.',
    '{value}개 토큰을 건너뛰어요. 공통 구간을 넘은 상태에는 다른 내용이 섞여 있어요. 0이면 처음부터 계산해요.',
    'On saute {value} tokens. Les états au-delà du préfixe commun correspondent à une autre suite. Zéro impose de repartir du début.',
  ],
} satisfies WordDefinition
