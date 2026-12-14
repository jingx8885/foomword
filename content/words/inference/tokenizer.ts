import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Tokenizer",
    meaning: "Converts text into units represented by token IDs.",
    prompt: "The {target} endpoint reports a different token count from the offline client. Compare IDs with identical vocabularies and special-token settings on whitespace, emoji and Chinese.",
    task: "“red sky blue” · {red: 1, sky: 2, <unk>: 0}",
  },
  zh: {
    name: "分词器",
    meaning: "把文本切成词元，并转换成模型可读的数字编号。",
    prompt: "{target} 接口和离线客户端算出的词元数对不上。统一词表和特殊标记配置，拿空格、表情和中文逐个比对 ID。",
    task: "“red sky blue” · {red: 1, sky: 2, <unk>: 0}",
  },
  ja: {
    name: "トークナイザー",
    meaning: "文をトークンに分け ID に変換します。",
    prompt: "{target} の API とオフラインの個数が違います。語彙と特殊記号を揃え、空白、絵文字、中国語の ID を比較してください。",
    task: "“red sky blue” · {red: 1, sky: 2, <unk>: 0}",
  },
  es: {
    name: "Tokenizador",
    meaning: "Divide el texto en unidades y las convierte en identificadores.",
    prompt: "El servicio en {target} y el cliente discrepan. Iguala vocabulario y tokens especiales y compara los ID con espacios, emojis y chino.",
    task: "“red sky blue” · {red: 1, sky: 2, <unk>: 0}",
  },
  ko: {
    name: "토크나이저",
    meaning: "텍스트를 토큰으로 나누고 번호로 변환해요.",
    prompt: "{target} API와 로컬의 토큰 수가 달라요. 어휘와 특수 토큰 설정을 맞추고 공백, 이모지, 중국어 ID를 비교해 주세요.",
    task: "“red sky blue” · {red: 1, sky: 2, <unk>: 0}",
  },
  fr: {
    name: "Tokenizer",
    meaning: "Découpe le texte en unités converties en identifiants.",
    prompt: "Le service en {target} et le client divergent. Aligne vocabulaire et tokens spéciaux puis compare les ID sur espaces, émojis et chinois.",
    task: "“red sky blue” · {red: 1, sky: 2, <unk>: 0}",
  },
  tags: "llm python 推理引擎 大模型 tokenization token id encode decode 分词 编码",
  related: ['model-weights', 'chat-template', 'quantization'],
  demo: () => {
    const vocabulary = ['<unk>', 'red', 'sky']
    return 'red sky blue'.split(' ').map(word => Math.max(0, vocabulary.indexOf(word)))
  },
  expected: [1,2,0],
} satisfies WordDefinition
