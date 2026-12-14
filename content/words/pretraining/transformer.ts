import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Transformer",
    meaning: "Architecture stacking attention and feed-forward layers with residual connections.",
    prompt: "Trace a decoder block in {target} from input to the MLP. Log shapes and verify both residual additions preserve the hidden dimension.",
    task: "residuals · x = [1,2] · h = x + [0.5,−1] · y = h + 2h",
  },
  zh: {
    name: "Transformer 架构",
    meaning: "把注意力层和前馈网络通过残差连接堆叠起来的架构。",
    prompt: "帮我跟一遍 {target} 解码器块从输入到前馈层的张量形状，检查两次残差相加前后隐藏维度有没有变化。",
    task: "residuals · x = [1,2] · h = x + [0.5,−1] · y = h + 2h",
  },
  ja: {
    name: "Transformer",
    meaning: "注意機構と順伝播層を残差接続で重ねる構造です。",
    prompt: "{target} のデコーダーで各形状を記録し、二つの残差接続で次元が保たれるか確認してください。",
    task: "residuals · x = [1,2] · h = x + [0.5,−1] · y = h + 2h",
  },
  es: {
    name: "Transformer",
    meaning: "Arquitectura de atención, capas densas y conexiones residuales.",
    prompt: "Registra dimensiones del bloque en {target} y verifica las dos sumas residuales.",
    task: "residuals · x = [1,2] · h = x + [0.5,−1] · y = h + 2h",
  },
  ko: {
    name: "트랜스포머",
    meaning: "어텐션과 피드포워드 층을 잔차 연결로 쌓는 구조예요.",
    prompt: "{target} 디코더 블록의 모양을 추적하고 두 잔차 연결에서 차원을 확인해 주세요.",
    task: "residuals · x = [1,2] · h = x + [0.5,−1] · y = h + 2h",
  },
  fr: {
    name: "Transformer",
    meaning: "Architecture à attention, couches denses et connexions résiduelles.",
    prompt: "Trace les dimensions du bloc en {target} et contrôle les deux additions résiduelles.",
    task: "residuals · x = [1,2] · h = x + [0.5,−1] · y = h + 2h",
  },
  tags: "llm python 预训练 大模型 decoder block residual mlp layernorm 架构",
  related: ['self-attention', 'causal-mask', 'position-encoding'],
  demo: () => {
    const input = [1,2]
    const attention = [0.5,-1]
    const hidden = input.map((value,index) => value + attention[index])
    return hidden.map(value => value + 2 * value)
  },
  expected: [4.5,3],
} satisfies WordDefinition
