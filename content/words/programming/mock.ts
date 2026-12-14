import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 2,
  order: 32,
  en: {
    name: "Mock",
    meaning: "Replace an external dependency with a test double that records how it was called.",
    prompt: "The {target} tests send real emails. Inject a mock mailer, capture recipient and body in order and assert the send count without network calls.",
    task: "Mock a mailer, send \"Hi\" and \"Thanks\" without contacting a server and return the recorded messages",
  },
  zh: {
    name: "模拟对象",
    meaning: "用记录调用情况的测试替身代替外部依赖。",
    prompt: "{target} 测试跑一次就真发邮件。换成邮件服务的模拟对象，按顺序记录收件人和正文，不联网也能断言发送次数。",
    task: "模拟邮件服务，依次发送 \"Hi\" 和 \"Thanks\"，不连接服务器，返回记录的消息",
  },
  ja: {
    name: "モック",
    meaning: "外部の依存先を、呼び出し内容を記録するテスト用の代役に置き換えます。",
    prompt: "{target} のメールをモックに差し替え、通信なしで宛先、本文、件数を確認してください。",
    task: "メール送信を模擬してサーバーに接続せず \"Hi\"、\"Thanks\" を送り、記録された文面を返す",
  },
  es: {
    name: "Objeto simulado",
    meaning: "Sustituye un servicio externo por un doble de prueba que registra las llamadas recibidas.",
    prompt: "Sustituye el correo en {target} por un doble que registre destinatarios y mensajes sin conexión.",
    task: "Simula un servicio de correo, envía \"Hi\" y \"Thanks\" sin contactar con un servidor y devuelve los mensajes registrados",
  },
  ko: {
    name: "모의 객체",
    meaning: "외부 의존성을 호출 내역을 기록하는 테스트 대역으로 바꿉니다.",
    prompt: "{target} 메일 서비스를 모의 객체로 바꾸고 오프라인에서 수신자와 본문, 횟수를 검사해 주세요.",
    task: "메일 발송기를 모의 구현해 서버 연결 없이 \"Hi\"와 \"Thanks\"를 보내고 기록된 메시지를 반환해 줘",
  },
  fr: {
    name: "Objet simulé",
    meaning: "Remplace une dépendance externe par une doublure de test qui enregistre les appels reçus.",
    prompt: "Simule l’envoi de courriels en {target} et vérifie hors ligne destinataires, contenu et nombre d’envois.",
    task: "Simule un service de messagerie, envoie \"Hi\" et \"Thanks\" sans contacter de serveur et renvoie les messages enregistrés",
  },
  tags: "Jest Vitest pytest Mockito testing spy Python JavaScript Java",
  related: ['unit-test', 'dependency-injection', 'polymorphism'],
  demo: () => {
    const messages = new Array()
    const mailer = { send: (text = '') => messages.push(text) }
    mailer.send('Hi')
    mailer.send('Thanks')
    return messages
  },
  expected: ['Hi', 'Thanks'],
} satisfies WordDefinition
