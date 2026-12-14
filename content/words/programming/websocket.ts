import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 10,
  order: 48,
  en: {
    name: "WebSocket",
    meaning: "A persistent connection lets the client and server send messages to each other at any time.",
    prompt: "Our {target} chat opens a new connection per message. Reuse one WebSocket, preserve message order and close it when the room unmounts.",
    task: "Simulate a WebSocket sending \"Hi\" and \"Bye\" on one connection. Return the server replies, prefixing each with \"Echo \"",
  },
  zh: {
    name: "WebSocket 双向通信",
    meaning: "通过持久连接，客户端和服务器都可以主动向对方发送消息。",
    prompt: "{target} 聊天每发一句就新建连接。一个房间复用一条 WebSocket，保持消息顺序，离开房间时关闭。",
    task: "模拟在同一条 WebSocket 连接上发送 \"Hi\" 和 \"Bye\"，给每条消息加上前缀 \"Echo \"，返回服务器回复",
  },
  ja: {
    name: "WebSocket通信",
    meaning: "接続を維持し、クライアントとサーバーがいつでも互いにメッセージを送れます。",
    prompt: "{target} で部屋ごとに WebSocket を再利用し、順序を保ち退室で閉じてください。",
    task: "同じ WebSocket 接続で \"Hi\" と \"Bye\" を送る処理を模擬し、各文頭に \"Echo \" を付けた返信を返す",
  },
  es: {
    name: "Conexión WebSocket",
    meaning: "Una conexión persistente permite al cliente y al servidor enviarse mensajes en cualquier momento.",
    prompt: "En {target} reutiliza un WebSocket por sala, respeta el orden y cierra al salir.",
    task: "Simula el envío de \"Hi\" y \"Bye\" por una conexión WebSocket y devuelve las respuestas del servidor con el prefijo \"Echo \"",
  },
  ko: {
    name: "웹소켓",
    meaning: "연결을 유지해 클라이언트와 서버가 언제든 서로 메시지를 보낼 수 있습니다.",
    prompt: "{target} 채팅방마다 WebSocket 하나를 재사용하고 순서를 지켜 퇴장 시 닫아 주세요.",
    task: "WebSocket 연결 하나로 \"Hi\"와 \"Bye\"를 보내는 과정을 모의 실행하고 각각 앞에 \"Echo \"를 붙인 서버 응답을 반환해 줘",
  },
  fr: {
    name: "Connexion WebSocket",
    meaning: "Une connexion persistante permet au client et au serveur de s’envoyer des messages à tout moment.",
    prompt: "En {target} réutilise un WebSocket par salon, conserve l’ordre et ferme-le à la sortie.",
    task: "Simule l’envoi de \"Hi\" et \"Bye\" sur une connexion WebSocket et renvoie les réponses du serveur préfixées par \"Echo \"",
  },
  tags: "JavaScript Node.js Go Python network chat realtime bidirectional browser",
  related: ['streaming', 'client-side-prediction'],
  demo: () => {
    const replies = new Array()
    const socket = { send: (message = '') => replies.push(`Echo ${message}`) }
    socket.send('Hi')
    socket.send('Bye')
    return replies
  },
  expected: ['Echo Hi', 'Echo Bye'],
} satisfies WordDefinition
