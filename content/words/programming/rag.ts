import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 7,
  order: 45,
  en: {
    name: "RAG",
    meaning: "Retrieval-augmented generation finds relevant documents and gives them to the model as context for its answer.",
    prompt: "The {target} docs assistant invents configuration values. Retrieve the relevant manual passage first, cite it in the answer and say when no matching value is documented.",
    task: "Simulate retrieval for \"port\" from [\"color blue\",\"port 8080\"]. Use the matching line to generate \"Port\" followed by a space and the number",
  },
  zh: {
    name: "检索增强生成",
    meaning: "先检索与问题相关的文档，再将文档作为上下文提供给模型生成回答。",
    prompt: "{target} 文档助手老是编配置值。先检索对应的手册段落，回答时标出依据，没查到就说明文档里没写。",
    task: "从 [\"color blue\",\"port 8080\"] 检索 \"port\"，模拟基于匹配行生成由 \"Port\"、空格和端口号组成的回答",
  },
  ja: {
    name: "検索拡張生成",
    meaning: "質問に関連する文書を検索し、回答のための文脈としてモデルに渡します。",
    prompt: "{target} で該当する手順書を検索し、出典を示して記載がなければ明記してください。",
    task: "[\"color blue\",\"port 8080\"] から \"port\" を検索し、一致した行から \"Port\"、空白、番号の順で回答を生成する処理を模擬する",
  },
  es: {
    name: "Generación aumentada por recuperación",
    meaning: "Busca documentos pertinentes y los entrega al modelo como contexto para responder.",
    prompt: "En {target} busca el pasaje del manual, cítalo y reconoce cuando no conste el valor.",
    task: "Simula una búsqueda de \"port\" en [\"color blue\",\"port 8080\"]. Usa la línea encontrada para generar \"Port\" seguido de un espacio y el número",
  },
  ko: {
    name: "검색 증강 생성",
    meaning: "관련 문서를 검색해 모델이 답변할 때 참고할 문맥으로 제공합니다.",
    prompt: "{target} 문서 도우미가 매뉴얼을 검색해 근거를 밝히고 없는 값은 없다고 답하게 해 주세요.",
    task: "[\"color blue\",\"port 8080\"]에서 \"port\"를 찾아 해당 줄로 \"Port\", 공백, 번호를 차례대로 출력하는 과정을 모의 실행해 줘",
  },
  fr: {
    name: "Génération augmentée par recherche",
    meaning: "Retrouve des documents pertinents et les donne au modèle comme contexte pour sa réponse.",
    prompt: "En {target} récupère le passage du manuel, cite-le et signale les valeurs non documentées.",
    task: "Simule la recherche de \"port\" dans [\"color blue\",\"port 8080\"]. Utilise la ligne trouvée pour générer \"Port\" suivi d’une espace et du numéro",
  },
  tags: "AI LLM RAG retrieval augmented generation embedding vector search prompt knowledge base",
  related: ['context-window', 'tokenization', 'tool-calling', 'attention', 'embedding', 'cosine-similarity'],
  demo: () => {
    const docs = ['color blue', 'port 8080']
    const context = docs.find(line => line.startsWith('port '))
    return context ? `Port ${context.split(' ')[1]}` : 'Unknown'
  },
  expected: 'Port 8080',
} satisfies WordDefinition
