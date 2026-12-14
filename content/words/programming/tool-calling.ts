import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 8,
  order: 47,
  en: {
    name: "Tool Calling",
    meaning: "A model requests a named function with structured arguments. The application runs it and returns the result.",
    prompt: "Connect the {target} assistant to the local add tool. Validate the tool name and two numeric arguments, then return a structured result or a clear input error.",
    task: "Simulate a model calling the local tool \"add\" with arguments [7,5]. Check the tool name, execute the addition and return its result",
  },
  zh: {
    name: "工具调用",
    meaning: "模型用结构化参数请求调用指定函数，由应用执行并回传结果。",
    prompt: "给 {target} 助手接本地加法工具。先核对工具名和两个数字参数，返回结构化结果，参数不对明确指出哪项有问题。",
    task: "模拟模型以 [7,5] 为参数请求本地工具 \"add\"，核对工具名，执行加法并返回结果",
  },
  ja: {
    name: "ツール呼び出し",
    meaning: "モデルが関数名と構造化された引数を指定し、アプリが実行して結果を返します。",
    prompt: "{target} で加算ツール名と 2 数値を検証し、構造化結果か入力エラーを返してください。",
    task: "引数 [7,5] でローカルツール \"add\" を呼ぶモデルを模擬し、名前を確認して加算結果を返す",
  },
  es: {
    name: "Llamada a herramientas",
    meaning: "El modelo solicita una función por nombre con argumentos estructurados. La aplicación la ejecuta y devuelve el resultado.",
    prompt: "En {target} valida el nombre de la herramienta de suma y dos números y devuelve resultado estructurado o error.",
    task: "Simula la petición de la herramienta local \"add\" con [7,5]. Verifica el nombre, suma y devuelve el resultado",
  },
  ko: {
    name: "도구 호출",
    meaning: "모델이 함수 이름과 구조화된 인자를 보내면 앱이 실행하고 결과를 돌려줍니다.",
    prompt: "{target} 덧셈 도구 이름과 숫자 두 개를 확인해 구조화한 결과나 입력 오류를 반환해 주세요.",
    task: "모델이 인자 [7,5]로 로컬 도구 \"add\"를 요청한다고 가정하고 도구 이름을 확인한 뒤 덧셈 결과를 반환해 줘",
  },
  fr: {
    name: "Appel d’outil",
    meaning: "Le modèle demande une fonction nommée avec des arguments structurés. L’application l’exécute et renvoie le résultat.",
    prompt: "En {target} vérifie le nom de l’outil d’addition et ses deux nombres puis renvoie un résultat structuré ou une erreur.",
    task: "Simule une demande de l’outil local \"add\" avec [7,5]. Vérifie son nom, effectue l’addition et renvoie le résultat",
  },
  tags: "AI agent LLM function calling JSON schema tools Python TypeScript",
  related: ['context-window', 'tokenization', 'rag'],
  demo: () => {
    const call = { name: 'add', args: [7, 5] }
    const add = (left = 0, right = 0) => left + right
    if (call.name !== 'add') throw new Error('Unknown tool')
    return add(...call.args)
  },
  expected: 12,
} satisfies WordDefinition
