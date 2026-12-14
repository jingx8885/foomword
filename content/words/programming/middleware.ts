import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 4,
  order: 27,
  en: {
    name: "Middleware",
    meaning: "Run reusable processing steps between receiving a request and sending its response.",
    task: "Pass the request text \"  hello  \" through a trim step followed by an uppercase step",
  },
  zh: {
    name: "中间件",
    meaning: "在收到请求和发送响应之间插入可复用的处理步骤。",
    task: "将请求文本 \"  hello  \" 先去掉首尾空格，再转为大写",
  },
  ja: {
    name: "ミドルウェア",
    meaning: "リクエストの受信から応答の送信までに再利用可能な処理を挟みます。",
    task: "リクエストの文字列 \"  hello  \" の前後の空白を取り除き、その後大文字にする",
  },
  es: {
    name: "Middleware",
    meaning: "Ejecuta pasos reutilizables entre la recepción de una petición y el envío de la respuesta.",
    task: "Quita los espacios de los extremos del texto \"  hello  \" de una petición y luego conviértelo a mayúsculas",
  },
  ko: {
    name: "미들웨어",
    meaning: "요청을 받은 뒤 응답을 보내기 전에 재사용 가능한 처리 단계를 실행합니다.",
    task: "요청 텍스트 \"  hello  \" 양쪽의 공백을 제거한 다음 대문자로 변환해 줘",
  },
  fr: {
    name: "Intergiciel",
    meaning: "Exécute des étapes réutilisables entre la réception d’une requête et l’envoi de sa réponse.",
    task: "Retire les espaces autour du texte \"  hello  \" d’une requête puis passe-le en majuscules",
  },
  tags: "Node.js Express Python Django Go Java PHP Laravel Ruby Rack HTTP pipeline backend",
  related: ['api', 'serialization', 'validation', 'regular-expression'],
  demo: () => {
    const pipeline = [(text = '') => text.trim(), (text = '') => text.toUpperCase()]
    return pipeline.reduce((text, step) => step(text), '  hello  ')
  },
  expected: 'HELLO',
} satisfies WordDefinition
