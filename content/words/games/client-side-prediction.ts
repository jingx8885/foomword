import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 10,
  order: 35,
  en: {
    name: "Client-Side Prediction",
    meaning: "Apply local input immediately, then replay unconfirmed inputs on the latest server state.",
    prompt: "The {target} avatar snaps back on network updates. Start from the confirmed position and replay only inputs newer than the acknowledged sequence.",
    task: "The server confirms input 1 at x=10. Replay unconfirmed moves from inputs 1–3 with deltas [3,2,-1] and return x",
  },
  zh: {
    name: "客户端预测",
    meaning: "本地立即响应操作，收到服务器状态后再重放尚未确认的输入。",
    prompt: "{target} 角色收到服务端更新时往回跳。以确认位置为起点，只重放还没被确认的输入，避免重复移动。",
    task: "服务端确认输入 1 后位置为 x=10，输入 1 到 3 的位移为 [3,2,-1]，重放未确认的操作并返回 x",
  },
  ja: {
    name: "クライアントサイド予測",
    meaning: "ローカル入力を即座に反映し、最新のサーバー状態から未確認入力を再実行します。",
    prompt: "{target} で確定位置から未確認の入力だけ再適用してください。",
    task: "サーバーが入力 1 後の x=10 を確認。入力 1〜3 の移動量が [3,2,-1] のとき、未確認の移動を再実行して x を返して",
  },
  es: {
    name: "Predicción del cliente",
    meaning: "Aplica enseguida la entrada local y reproduce las entradas sin confirmar sobre el último estado del servidor.",
    prompt: "En {target} parte de la posición confirmada y reproduce solo entradas pendientes.",
    task: "El servidor confirma la entrada 1 en x=10. Si las entradas 1 a 3 desplazan [3,2,-1], reproduce solo las pendientes y devuelve x",
  },
  ko: {
    name: "클라이언트 예측",
    meaning: "로컬 입력을 즉시 적용하고 최신 서버 상태에서 미확인 입력을 다시 실행합니다.",
    prompt: "{target}에서 확정 위치부터 미확인 입력만 다시 적용해 주세요.",
    task: "서버가 입력 1 직후 x=10을 확인했고 입력 1부터 3까지의 변위가 [3,2,-1]일 때 미확인 입력을 다시 실행하고 x를 반환해 줘",
  },
  fr: {
    name: "Prédiction côté client",
    meaning: "On applique aussitôt les commandes locales, puis on rejoue les commandes non confirmées à partir du dernier état serveur.",
    prompt: "En {target} repars de la position confirmée et rejoue seulement les entrées en attente.",
    task: "Le serveur confirme la commande 1 à x=10. Les commandes 1 à 3 déplacent de [3,2,-1]. Rejoue celles en attente et renvoie x",
  },
  tags: "multiplayer netcode reconciliation C++ C# Unity Unreal",
  related: ['websocket', 'streaming'],
  demo: () => {
    const confirmed = 1
    return [3, 2, -1].slice(confirmed).reduce((position, movement) => position + movement, 10)
  },
  expected: 11,
} satisfies WordDefinition
